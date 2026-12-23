# Everything In Between: vision, design, architecture, roadmap

## 1. The vision, as understood

This is a gift for one person, not a product with a love theme. It should work like being known by someone: you
don't get told you're understood, you keep running into evidence. So the player's main verb is **noticing**, and the
world's quiet secret is that someone was noticing first.

Three rules follow from that:

- **Attention is the mechanic.** Nothing is scored. The world changes because you looked, or looked from somewhere
  else, or (once) looked away.
- **No invented facts.** The world is complete without personal details, and never pretends to have them. Real ones
  are added only after the giver approves each one (`PERSONAL_CONTENT.md`).
- **Nothing private in the open.** The repository is public, so personal words exist in it only encrypted.

## 2. The idea that holds it together

A major key has seven three-note chords. Placed in this order, each differs from its neighbour by exactly one note, and
the chain closes into a ring:

| # | Place | Chord | Notes | What moves from the last place | Hour |
|---|---|---|---|---|---|
| 1 | The Arrival | C | C E G | A→G | sunset |
| 2 | The Curiosity House | E minor | B E G | C→B | dusk |
| 3 | The Sound Garden | G | B D G | E→D | night |
| 4 | The Observatory | B diminished | B D F | G→F | deep night |
| 5 | The Archive of Little Things | D minor | A D F | B→A | before dawn |
| 6 | The Unseen Garden | F | A C F | D→C | morning |
| 7 | The Somewhere Else | A minor | A C E | F→E | no hour |

The seven places are islands in that ring. Walk round it and the harmony moves one voice per bridge while the sky
turns through a day. The player isn't told. They can work it out in the Sound Garden, and the ending confirms it.

**The Place Between Everything is the middle of the ring.** It is in view from the first minute: empty air, then a pale
trunk, then a willow that gains one sweep of strands, in that place's colour, for each thing understood. The final
destination is somewhere the player has been building without being told.

## 3. The Recognition loop

1. **Notice.** Rest your eyes on something. A paper-light moth, the companion, drifts to it and a line appears.
2. **Become curious.** Tap it.
3. **Investigate.** Every place has its own hands-on act (below), never a fetch quest.
4. **Connect.** Understanding something leaves a *bubble* with a small world inside. Hold it up to anything, anywhere.
5. **Understand.** The connection says what it means, a place changes, the music gains a layer, the willow grows.

Wrong connections cost nothing and get an answer. A hint is always one tap away and never judges.

| Place | The act | Carried in | Carried out |
|---|---|---|---|
| Arrival | Turn mirrors until a stray coin of sunset reaches the tree | (nothing) | A house with one window lit |
| Curiosity House | A model of the room you are in, with a speck of light that is you. Make the room agree with it | the house | A tune with a note missing |
| Sound Garden | Three stones sing at once. Move one note at a time until you have met all seven chords | the tune | Three lights that hum |
| Observatory | Scattered glass becomes a picture only from the right place to stand | the lights | A key drawn in stars |
| Archive | Turn five small things over until each shows the mark somebody left | the key | A seed that was kept |
| Unseen Garden | Flowers that open only when they aren't stared at | the seed | A picture of someone walking |
| Somewhere Else | Endless mirrored rooms where only the reflection tells the truth | the picture | (the way in) |

## 4. The Perspective Engine

Every changeable thing in the world is a **facet**: a condition over what has been understood, and what it does to
geometry, light, words or sound. Two rules make it feel like meaning rather than unlocking:

- **It waits for you.** A change in another place plays when you come back, so you see it happen.
- **Things don't get replaced, they get reread.** The same objects gain a second and third caption.

New architecture arrives through one signature effect: matter condensing outward from the thing you understood.

## 5. Architecture

TypeScript, Vite, three.js. No runtime services, no third-party requests, no downloaded art.

```
src/core         renderer and quality tiers, post, input (touch, mouse, keys), player, save
src/recognition  the state machine (pure, tested), facets
src/gfx          procedural surfaces, reveal material, foliage, sky, water, geometry kit
src/audio        the score: harmony from ring position, layers from understanding, instruments
src/world        ring layout, bridges, walkable space, companion, the seven places and the middle
src/content      every word, the thread graph, personal slots
src/ui           captions, bubbles, threads, settings
```

- `recognition/` never touches three.js, so the whole game can be proved completable in a unit test.
- Static geometry is merged per material per place, foliage is instanced, distant places drop their detail.
- A fixed pool of point lights moves to the nearest lamps, so shaders never recompile while you walk.

## 6. What earlier projects taught this one

| Seen in | Taken as a lesson | Not repeated |
|---|---|---|
| Undershade | One perceptual rule carried through a whole world; layered score tied to progress | Fixed camera distance; here you stand inside |
| Impossible Architecture | Test the graph, not the screen; never recompile lights | Systems so rich that they need a tutorial |
| The Weather Thieves | Scripted playthroughs with real input; all sound synthesised | Stickers, medals and arcade extras that dilute the feeling |
| Hollowmere | Written art-direction rules; quality tiers that keep the look | (a board seen from outside) |
| 11:11 | Personal content as slots a stranger can play without | Readable personal files in a public repository |
| An Evening of Time | Memories placed in a walkable world | Keepsakes collected as a list; messages delivered as dialogue |
| Several single-file games | (speed of making) | One 2 MB file nobody can safely change |

## 7. Roadmap

1. Rendering, movement, camera, interaction, save
2. The Arrival
3. The Curiosity House and cross-place discovery
4. The remaining places
5. The Perspective Engine across all of them
6. Personal observations (**needs the giver's approval, item by item**), music, storytelling
7. The Place Between Everything
8. Mobile, accessibility, performance, QA

Current state is tracked in `STATUS.md`, including what has *not* been verified.

## 8. Risks

| Risk | Answer |
|---|---|
| Personal words leaking from a public repo | git-ignored source, sealed pack (AES-GCM, PBKDF2), approval flag enforced by the sealing tool |
| Procedural art looking generic | A few strong structures per place, box-mapped surfaces with real relief, one light idea per place |
| Mobile GPU limits | Three tiers, merged geometry, instancing, fixed light pool, dynamic resolution |
| Puzzles that stall someone | No fail states, layered hints, visual equivalents for every sound |
| The ending ringing false | The game writes no letter. It holds a place for a real one |
