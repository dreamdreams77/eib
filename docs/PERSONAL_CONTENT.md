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

## Gifts: things to do, not captions

`src/world/gifts/` holds eleven small interactive pieces. The repository contains their shapes and behaviour only. Each one is built into the world only if the opened pack has a `gifts` entry for it, so without a pack nothing is missing and nothing hints at them.

```json
{ "gift": "clock", "title": "Shown in Threads once found", "approved": true, "say": { "look": ["…"], "done": ["…"], "after": ["…"] } }
```

| Gift | Where | What it asks of you | Keys in `say` |
|---|---|---|---|
| `teddies` | Arrival | Carry the lone bear to the other two | lone, look, lift, pair, pairlook, done, after |
| `rice` | Curiosity House | Boil, turn down, wait, rest, lift the lid | name, look, start, watched, boil, low, peek, peek2, rest, ready, done, after |
| `decks` | Sound Garden | Bring in four layers; flip through a crate | sign, name, look, crate, cratelook, layer1–4, done, stop, after, plus `records` |
| `singing` | Sound Garden | Tap a microphone, hear a real recording | name, look, before, after, look_waiting, waiting, plus `voices` |
| `windows` | Observatory | Move the moon until both rooms have it | name, look, left, right, done, again, after |
| `dice` | Archive | A short roleplaying game with a d20 | name, look, intro, twenty, one, left, done, after, plus `scenes` |
| `duel` | Archive | A pun contest against an egg; nobody loses | name, look, intro, again, left, note, done, after, plus `rounds` |
| `footsteps` | Unseen Garden | Read the blank book, walk, look back | name, look, book, done, after |
| `workbench` | Somewhere Else | Catch five loose ideas | orb, look, name, desk, idea1–5, done, after |
| `hammock` | The willow | Lie down; it greets by the real local hour | meet (title-screen button; an optional second line replaces it once the story is finished), name, look, sign, signname, signlook, night, morning, day, till_morning, till_night, up, leave, after |
| `clock` | The willow | Turn the hands to 11:11, 12:34 or 1:43 | name, look, turn, wish, also, love, wish_now, love_now, after |

The clock also answers the player's real clock at those minutes, anywhere in the world outside the mirrored rooms.

**Recordings.** Put an MP3 in `private/voice/` and name it in the entry: `"voices": [{ "title": "…", "file": "voice/song.mp3", "lines": ["…"] }]`. `npm run seal` encrypts it into the pack. Without a recording the microphone is still there: a tap makes it thump and says `waiting`, and it isn't marked as found. Seal again with a recording and it plays. Record only what you have the right to share: a cover sung for one person in a sealed file is still a cover.

**Opening it.** Three ways: a link ending in `#the-phrase-with-hyphens` (the part after # is never sent to a server, and is removed from the address bar once read), the phrase box on the title screen, or the letter. A device that has opened it once stays open, and picks up a pack you seal again later with the same phrase.

**Testing.** `EIB_PHRASE="…" node qa/gifts.mjs desktop` does every gift with real taps (`SHOTS=1` for pictures), and `node qa/door.mjs` tries the ways in.

**Publishing without a lock.** `npm run build && npm run words` puts the approved words in `dist/words.json`, unencrypted, and the game reads them straight away with no phrase. Anyone who can open the published copy, or the branch it is served from, can read them. Never commit that file to a source branch.
