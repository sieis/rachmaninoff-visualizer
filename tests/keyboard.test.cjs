// Run the page's geometry and key action without a canvas or audio device.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const geometry = html.split('// ---------- Keyboard geometry ----------')[1].split('// ---------- Canvas ----------')[0];

function piano(W, H, keys, zoom = false) {
  const state = {
    W, H, S: { keys }, zoom,
    matchMedia: () => ({ matches: W < 720, addEventListener() {} }),
    document: { getElementById: () => ({ setAttribute() {} }) },
    reducedMotion: { matches: false }, held: new Map(), downBar: [], releasedAt: [],
  };
  return vm.runInNewContext(geometry + `
    typing = zoom;
    layoutKeys();
    ({ noteAt, projectKey, keyGeo, keyTravel, travel, startStroke, held, downBar,
       releasedAt, reducedMotion, ww: W / whiteCount });
  `, state);
}

test('Each pitch stays on its lane at the strip and can be played along its angled surface', () => {
  for (const [width, height, keys, zoom] of [
    [1440, 900, .16], [1920, 700, .05], [390, 844, .3], [390, 844, .16, true],
  ]) {
    const { noteAt, projectKey, keyGeo, travel, ww } = piano(width, height, keys, zoom);
    const kh = height * keys, top = height - kh;
    assert.equal(noteAt(width / 2, top - 1), null);
    for (const press of [0, .5, 1]) {
      travel.fill(press);
      let whites = 0;
      for (let n = zoom ? 60 : 21; n <= (zoom ? 83 : 108); n++) {
        const black = [1, 3, 6, 8, 10].includes(n % 12);
        const center = (whites + (black ? 0 : .5)) * ww;
        if (!black) whites++;
        const k = projectKey(keyGeo[n], ww, kh, press);
        assert.ok(Math.abs(k.x - center) < 1e-6);
        assert.equal(noteAt(center, top), n);
        assert.equal(noteAt((k.x + k.front) / 2, top + k.lip / 2), n);
        assert.equal(noteAt(k.front, top + (k.lip + Math.min(kh, k.bottom)) / 2), n);
        if (black) assert.notEqual(noteAt(k.front, top + k.bottom + 1), n);
        if (press) assert.ok(k.lip > projectKey(keyGeo[n], ww, kh, 0).lip);
      }
    }
  }
  assert.equal(piano(900, 600, 0).noteAt(450, 599), null);
});

test('Short taps finish their stroke, held notes stay down and reduced motion switches instantly', () => {
  const p = piano(1440, 900, .16);
  p.startStroke({ note: 60, start: 100, vel: .875 }); // 30 ms attack
  p.releasedAt[60] = 105;
  assert.equal(p.keyTravel(60, 100), 0);
  assert.equal(p.keyTravel(60, 115), .5);
  assert.equal(p.keyTravel(60, 130), 1);
  assert.equal(p.keyTravel(60, 182.5), .5);
  assert.equal(p.keyTravel(60, 235), 0);
  p.downBar[60] = {};
  assert.equal(p.keyTravel(60, 500), 1);
  p.reducedMotion.matches = true;
  assert.equal(p.keyTravel(60, 100), 1);
  delete p.downBar[60];
  assert.equal(p.keyTravel(60, 130), 0);
});

test('A repeated pitch lifts briefly unless another input is holding it', () => {
  const p = piano(1440, 900, .16);
  const strike = { note: 61, vel: .8, start: 100 };
  p.travel[61] = 1;
  p.downBar[61] = strike;
  p.startStroke(strike);
  assert.equal(p.keyTravel(61, 100), 1);
  assert.ok(p.keyTravel(61, 128) < .5);
  assert.equal(p.keyTravel(61, 180), 1);
  p.held.set(61, strike);
  p.startStroke({ ...strike, start: 200 });
  assert.equal(p.keyTravel(61, 228), 1);
});
