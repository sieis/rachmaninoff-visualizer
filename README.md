# Rachmaninoff Visualizer

A live piano visualizer for MIDI, microphone, touch, mouse and computer keyboard. Open `index.html` with the `scores/` folder beside it. Everything runs in the browser with no build step.

[Open the visualizer](https://rachmaninoff-visualizer.netlify.app/)

## Play

- **Play demo** loops Rachmaninoff’s complete *Prelude in G♭ major*, Op. 23 No. 10. At 50 BPM the 62 bars take 3 minutes 43 seconds. Play a note to take over, or choose **Stop demo**.
- Open the arrow beside **Play demo** or press `7` for **Controls → Live**. Under **Demo**, choose the prelude or the opening four bars of Beethoven’s *Moonlight Sonata* (about 18 seconds at 54 BPM). Switching pieces during playback starts the new piece from the beginning. The browser remembers your choice.
- **Score** uses each piece’s own tempo. To set a different speed, set **Click → Tempo** before playback and select **Use click**. The metronome can stay off. The sheet display follows the demo’s own meter and rhythm.
- Move **Live → Demo → Resonance** while listening to mimic a sustain pedal. At 0% the sound fades as each key lifts. The default 40% lets notes overlap for about half a second. At 100% each note can ring for up to three extra seconds. Playing the same pitch again damps the previous note. Resonance affects only demo audio. The keys and sheet music follow the written rhythm.
- **Controls → Live → Sound** starts on **Felt** for a softer attack. Choose **Piano** for the original sound. The choice applies to the demo and the on-screen and computer keyboards. The speaker controls their volume. Your browser remembers the instrument and resonance separately from visual presets.
- The keys pivot as you play. Harder strikes push them down faster. Bars, sparks and wires start at the fixed back edge of each key. With reduced motion enabled, keys switch instantly between raised and pressed.
- Click, touch or slide across the piano. On narrow screens, tap the keyboard icon to enlarge two octaves. Tap again to restore all 88 keys. External notes and the demo bring back the full piano automatically.
- For MIDI, open the app in Chrome or Edge over HTTPS or localhost, plug in your instrument and choose **Connect MIDI**. The app reconnects automatically when the browser reports permission. Your instrument provides the sound.
- Use the microphone icon to start or stop pitch detection. Choose **Controls → Live** for sensitivity and chord detection.

## Add a demo or instrument

Each score in [scores/](scores/) adds one entry to `window.demoScores`. [The prelude](scores/rachmaninoff-op23-10.js) follows the [Gutheil edition at the Sibley Music Library](https://hdl.handle.net/1802/29939). [Moonlight](scores/moonlight.js) generates the repeated triplets from the [first movement, bars 1–4](https://github.com/craigsapp/beethoven-piano-sonatas/blob/master/kern/sonata14-1.krn). These are programmed performances with fixed tempos and hand-set dynamics.

To add a piece, save a file such as `scores/example.js` and add `<script src="scores/example.js"></script>` after the other score scripts in `index.html`. The first score is the default. Append new pieces to preserve saved menu positions. Run `node --test` to check the registered scores for timing, pitch range and duplicate notes.

```js
window.demoScores.push({
  title: 'Example', composer: 'Your name', bpm: 72, meter: 3,
  bars: [
    [[0, 36, 55, 48], [0, 12, 70, 60, 64], [12, 12, 62, 67], [24, 12, 56, 64]],
  ],
});
```

Each bar contains rows of `[start, duration, velocity, ...pitches]`. Time starts at zero in each bar. A quarter note lasts 12 ticks, an eighth 6 and a triplet eighth 4. The meter counts quarter notes per bar. Use MIDI velocity 1–127 and piano pitches 21–108 (middle C is 60). Put pitches together to play a chord, leave a gap for a rest or extend a duration across the bar line for a tie.

In `index.html`, `bookDemo()` schedules audio and animation from the same notes. `soundNote()` synthesizes each pitch with two Web Audio oscillators. Add an entry to `instruments` to offer another sound. The harmonics and detuning shape the tone, and attack and decay control how it starts and fades. The demo and local keys share the instrument. External MIDI instruments still supply their own audio.

## Shortcuts

| Key | Action |
| --- | --- |
| `P` | Toggle computer piano mode |
| `A S D F G H J K` | Play white keys from C to C in piano mode |
| `W E T Y U` | Play black keys in piano mode |
| `Z` / `X` | Shift the computer piano down / up one octave |
| `H` / `F` | Toggle controls / fullscreen when piano mode is off |
| `N` / `M` | Toggle sheet music / metronome |
| `1`–`8` | Open a controls tab |
| `/` | Search settings across tabs |
| `R` | Randomize the look |

## Choose a look

Open the swatch beside **Play demo** to choose from 12 presets. Try **Afterglow** for radiant keys and Helix notes. **Moonlight** sets miniature planets in motion around the sun in Orrery. **Ember** pairs Binary’s twin suns with a fiery keyboard. The planets follow figure-eight paths between the suns, and low and high notes brighten different coronas. **Cathedral** combines a stained-glass window with faceted notes, and **Flux** weaves a twisting ribbon of light.

- Turn on **Keys → Radiant glow** for a halo above each key you play. **Glow width** spreads the light to either side without changing the notes. Drag the slider while the piano is silent to preview one halo. The decorative beams only appear during the intro and clear when you start playing or editing.
- **Notes → Bars → Appearance** changes how each note is drawn. Choose **Classic** for solid bars, **Helix** for two twisting strands or **Crystal** for translucent glass with glints that travel across its facets. Helix and Crystal keep turning as the notes rise after release. Your device’s reduced motion setting turns off the rotation. All three styles work with particles turned off.
- Turn on **Backdrop → Background → Green screen** for a solid green (`#00FF00`) background. This hides the gradient, uploaded picture and octave guides. Geometry, atmosphere, weather, notes and particles remain visible when enabled. For a flat green field behind the notes, turn off Starlight and any other atmospheric effects. The switch stays on this device across preset changes and Randomize.
- In **Backdrop → Atmosphere**, layer **Starlight**, **Nebula**, **Northern lights**, **Thunderstorm** and **Meteor shower**. Drag a slider to preview its effect. Zero turns the layer off. **Eclipse** and **Aurora** showcase the dust clouds and curtains of light.
- **Tempest** combines rain, note-driven Thunder clouds and the new Thunderstorm layer. Forks of lightning light up the sky periodically. A strong note can trigger a strike toward its register, with at least two seconds between strikes. The storm adds no sound.
- **Vesper** pairs a meteor shower with a geometry that appears as you play. With reduced motion enabled, the lightning, meteors, opening lights, Northern lights and idle geometry stay still.

Use **Controls → Presets** to save, load and share your own looks. Older codes keep their supported shapes. Codes for retired shapes open with Resonance, and codes from before note styles use Classic. Drag the editor by its title to detach it, resize from the corner and use **Dock** to return it to the right.

## Settings

- The tabs down the left side of the editor are Notes (what a played note sends up and that mode's settings), Color, Keys (radiant glow, keyboard height and strip), Effects (particles, weather, 8-bit), Backdrop (geometry and how it reacts), Image (a picture behind everything), Live (sound, microphone, click track, panel opacity), and Presets. Number keys `1` to `8` jump to a tab. Type in the search box at the top, or press `/`, to find a setting by name across every tab. Settings that don't apply to the current mode stay hidden.
- Presets saves the current look under a name, kept in this browser, and loads it again with one click. Saving under a name already in the list replaces it. Copy link and Copy code still share a look with anyone.
- Sheet music (or `N`) opens a see-through box over the visualizer that writes what you play on a grand staff. Drag it anywhere and resize it from its corner. The gear in its corner drops down its settings, and clicking it again hides them: Show picks Bars or Chord, Names shows or hides the names, Bars sets how many fit, and Opacity sets how see-through the box is. Below those is a copy of the Click settings. Bars writes each note in time from left to right, with a line after each note for as long as it was held. Live notes snap to eighth notes at the click track’s tempo and meter. Demo notes use their score positions. Notes struck a moment apart count as one chord. Each chord is named above the staff it sits on, and other notes by their own names, with bass names between the staves. Once the page fills, the next note clears the staff and starts again at the left. Chord shows only what you hold now. Notes are spelled to fit the chord (E♭m7 gives G♭, not F♯). Controls opacity (Live) sets how see-through the controls box is. None of these settings, nor the Click ones, are part of a preset or Randomize.
- Start click (Click), or `M`, runs a metronome with the first beat of each bar pitched higher. Tempo, Beats per bar, and Volume set it. While it runs, the notes window's Bars start on its first click and the page turns with it, played or not. With it off, the first note you play starts the bars at the same tempo.
- A sacred geometry backdrop turns behind the notes, colored from the same hue range as the keyboard. Pick one of fourteen shapes under Geometry in the controls and set its complexity, size, line weight, spin (either direction), opacity, and saturation.
- The backdrop listens to what you play. Each layer swells and brightens with its register, the hue drifts with the key you are in, and lines stitched between your notes build a kaleidoscope figure that fades after you let go. Play response (Reaction) sets how much, and 0 turns it off.
- Set Geometry appears (Reaction) to When played and the backdrop has no existence of its own. Each note draws a few rings of the figure's own lines: its register picks the layer, bass at the rim and treble at the core, and its pitch picks which lines. They draw themselves in around the figure, stay lit while the key is held, then unravel and fade after the release. Draw speed and Fade time, shown while this mode is on, set how fast the lines draw in and how long they linger.
- Circle of fifths connects the notes you hold into a chord. Flux knot turns in three dimensions. Increase Complexity on Flux knot to go from three loops to five or seven.
- In the Notes tab, MIDI sets the effect for instrument, on-screen, computer and demo notes. Microphone sets the effect for detected pitches. Each source has its own mode, so MIDI can play Thunder while the microphone draws Wireframe. Off lights up the keys and honors the Radiant glow setting. Note visualizer draws rising bars. Wireframe turns the backdrop grey and fires a wire from each key to a random point on its rim; where the wire lands, the note's color runs into the figure in threads along its own lines for as long as the key is held. Even a short note spreads far: Spread time (Reaction) sets how long the color keeps running after the wire lands, before it starts to fade. Sparks controls the particles that fall from the threads as they grow. With Held notes set to Keep spreading, a held key goes on spreading past that until it is released. Draw speed and Fade time set how fast the threads run and how long the fade takes. Thunder sends nothing up from the keys: each note lights a cloud of its color at a random place in the background, like lightning inside it, and the clouds blend where they overlap. A harder strike makes a bigger cloud. Cloud opacity, Cloud brightness, Cloud size, and Cloud fade set the look and how long a cloud lingers after the key is released.
- Start microphone (Microphone) lets the pitches it hears play the visualizer like keys, in the mode chosen under Microphone in Notes. Listen for picks One note, for a voice or a single instrument, or Chords, for a piano or anything playing several notes at once. Sensitivity sets how quiet a sound it will pick up. The section shows the notes it is hearing. Chords can miss a note an octave above another note in the chord.
- Dissolve (Notes), in Note visualizer, fades the bars out past a line above the keyboard and turns them into wisps of smoke that curl up and fade. Dissolve height sets how far up that line sits, from just above the keys to the top of the screen. Smoke amount sets how much smoke the bars give off, and Smoke spread how far it drifts and swells before it fades. Each note varies a little from these, so no two dissolve alike.
- Color by (Color) picks what sets a note's color: its place on the keyboard, its pitch class so octaves match, or how hard it was struck. Velocity sensitivity sets how much a hard strike brightens and widens its bar.
- Adjust the amount, speed, spread, size and lifetime of sparks under **Effects → Particles**. Note shedding controls how many sparks come from the bars as they rise.
- Under **Keys → Strip**, choose Felt for a thin colored line, LED for a band that flares over played keys or Fire for a bed of fire that rises with each strike. Fire uses a red-to-yellow palette for keys, notes and sparks. Brightness and Height adjust the LED and Fire effects.
- Rain or snow can fall behind the notes and splash on the top edge of the keyboard (Weather). Wind leans it either way and Fall speed sets its pace.
- 8-bit draws the whole picture in big square pixels with a few colors, like an old games console. Pixel size sets how big the blocks are, Color levels how many shades each of red, green, and blue gets, and Dither breaks smooth shading into a checkered pattern. Geometry set to Sharp keeps the backdrop figure's fine lines on top of the pixels, still behind the notes; Pixelated turns it to blocks with the rest. Randomize leaves 8-bit on or off as it is.
- Upload a picture to sit behind everything (Image), then set its opacity, blur, and dim. It stays in your browser and is not part of a preset.
- Deploys to Netlify as is.
