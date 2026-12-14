// Beethoven, Op. 27 No. 2, I, bars 1–4. Each bass octave supports a
// repeating pattern of eighth-note triplets. Middle C (60) is B-sharp in bar 4.
{
  const minor = [56, 61, 64];
  function phrase(start, beats, bass, pattern) {
    const length = beats * 12;
    const notes = [[start, length, 66, bass], [start, length, 55, bass + 12]];
    for (let t = 0; t < length; t += 4) {
      const pitch = pattern[(t / 4) % pattern.length];
      // Let each triplet ring together until the harmony changes.
      notes.push([start + t, Math.min(12, length - t), [62, 52, 67][(t / 4) % 3], pitch]);
    }
    return notes;
  }
  window.demoScores.push({
    title: 'Moonlight Sonata', composer: 'Beethoven', bpm: 54, meter: 4,
    bars: [
      phrase(0, 4, 37, minor),
      phrase(0, 4, 35, minor),
      [...phrase(0, 2, 33, [57, 61, 64]), ...phrase(24, 2, 30, [57, 62, 66])],
      [...phrase(0, 2, 32, [56, 60, 66, ...minor]), ...phrase(24, 2, 32, [56, 61, 63, 54, 60, 63])],
    ],
  });
}
