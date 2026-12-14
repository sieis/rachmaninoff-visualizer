// Run with node --test. Load the same scripts in the same order as the page.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const context = vm.createContext({ window: { demoScores: [] } });
for (const [, filename] of html.matchAll(/<script src="(scores\/[^"]+)"><\/script>/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, filename), 'utf8'), context, { filename });
}
const scores = context.window.demoScores;

test('The complete prelude is first, followed by the four-bar Moonlight excerpt', () => {
  const [prelude, moonlight] = scores;
  assert.match(prelude.title, /Prelude Op\. 23 No\. 10/);
  assert.deepEqual([prelude.meter, prelude.bpm, prelude.bars.length], [3, 50, 62]);
  assert.deepEqual([...prelude.bars[0][0]], [6, 6, 46, 61, 66, 70, 73]);
  assert.deepEqual([...prelude.bars.at(-1)[0]], [0, 36, 51, 42, 49, 54, 58, 66]);
  assert.match(moonlight.title, /Moonlight Sonata/);
  assert.deepEqual([moonlight.meter, moonlight.bpm, moonlight.bars.length], [4, 54, 4]);
  assert.deepEqual(Array.from(moonlight.bars[0].slice(2), row => row[0]), [0,4,8,12,16,20,24,28,32,36,40,44]);
});

test('Moonlight keeps the written triplet durations independent of resonance', () => {
  const triplets = scores[1].bars.flat().filter(row => row[3] >= 54);
  assert.equal(triplets.length, 48);
  for (const [, duration] of triplets) assert.equal(duration, 4);
});

for (const score of scores) test(score.title + ' has playable notes and valid timing', () => {
  const ticks = score.meter * 12;
  const attacks = new Set();
  assert.ok(score.bpm > 0 && ticks > 0);
  score.bars.forEach((bar, i) => {
    for (const [offset, duration, velocity, ...notes] of bar) {
      const where = `Bar ${i + 1}, tick ${offset}`;
      assert.ok(offset >= 0 && offset < ticks, where);
      assert.ok(duration > 0 && offset + duration <= (score.bars.length - i) * ticks, where);
      assert.ok(velocity > 0 && velocity <= 127 && notes.length, where);
      for (const note of notes) {
        assert.ok(Number.isInteger(note) && note >= 21 && note <= 108, where);
        const key = `${i * ticks + offset}/${note}`;
        assert.ok(!attacks.has(key), `${where} repeats note ${note} at the same instant`);
        attacks.add(key);
      }
    }
  });
  assert.ok(attacks.size > 0);
});
