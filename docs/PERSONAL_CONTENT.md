# Adding the real things

The world ships with no personal facts in it. Where one is missing, the game leaves the thing out, and the letter says plainly that it hasn't been written.

1. Create `private/personal.json`. Git ignores it, so it stays on your computer.

   ```json
   {
     "v": 1,
     "observations": [
       { "slot": "archive.letter", "title": "Short name for it", "lines": ["One caption.", "Another caption."], "approved": true },
       { "slot": "garden.melody", "title": "Your tune", "lines": ["Shown once it has played."], "melody": [[64, 1], [67, 1], [71, 2]], "approved": true },
       { "slot": "between.letter", "title": "The letter", "lines": ["First paragraph.", "Second paragraph."], "approved": true }
     ]
   }
   ```

   `melody` is a list of [MIDI note, length in beats]. Middle C is 60.
2. Set `"approved": true` only on entries you have checked. Anything else is left out.
3. Run `npm run seal` and choose a phrase. This writes `public/sealed.json`, which is encrypted.
4. Commit `public/sealed.json` and rebuild. The game asks for the phrase at the letter under the willow. After that, the other observations are waiting in their places.

The repository is public, so anyone can download the sealed file and try to guess the phrase. Use several words, and nothing guessable from your social media. If you want no risk at all, make the repository private or keep the sealed file out of it.

| Slot | Where it appears | When |
|---|---|---|
| `arrival.can` | The watering can by the tree | After The Archive |
| `house.shelf` | The seven small houses | As the shelf wakes |
| `garden.melody` | The piano plays it | After the seven chords |
| `observatory.dial` | The brass star dial | After the three figures |
| `archive.letter` | A bubble with no label | After the five things |
| `unseen.bench` | The bench | Look away, then back |
| `elsewhere.reflection` | Your reflection in the mirrored rooms | After the picture is hung |
| `between.letter` | Under the willow | At the end |

The first seven appear only once the phrase has been entered, so on a first visit they are a reason to walk back round.
