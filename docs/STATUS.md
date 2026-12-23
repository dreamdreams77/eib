# Where it stands

## Built
All seven places, the bridges, the willow in the middle and the letter. Each place has one real thing to do, changes when something is understood elsewhere, and stays open afterwards. The score follows where you are and what you've understood. Progress saves itself in the browser.

## Checked, and how
- `npm test`: the memory, the chord ring, saves, sealing and unsealing.
- `sh qa/all.sh "desktop phone" "0 1 2 3 4 5 6 7"`: plays every chapter with real key, mouse and touch events, on a 1280x720 desktop and a 390x844 phone. Walking, taps, drags and collisions are real. The head is aimed by the script, and drawing is skipped for speed.
- `node qa/play.mjs desktop 0 7`: the whole game in one sitting, then a reload.
- `node qa/look.mjs`: screenshots of each place. `node qa/cost.mjs`: what each place draws. `node qa/sound.mjs`: the score is audible and does not clip.
- `npm run build`.

The QA scripts expect the dev server on port 5199: `npx vite --port 5199`.

## Not checked
- **Real devices.** Everything ran in a simulated browser on a machine with no graphics card. Frame rate, heat and loading time on a real phone or laptop are unknown, and so are Safari and Firefox.
- **The music by ear.** Levels are measured. Whether it is beautiful needs a person.
- **A person who hasn't seen it.** The hints are written to rescue anyone, but nobody has been stuck in it yet.
- **Screen readers.** Buttons, captions and focus are labelled, but the world itself is visual.

## Waiting on a person
No personal observation has been added, and the letter is blank and says so. See `PERSONAL_CONTENT.md`.

## Personal gifts

Checked: every gift done from start to finish with real clicks (1280×720) and taps (390×844), including the real-time minutes; the phrase by link and by title screen, a wrong phrase, and coming back; chapters 0–7 on desktop with all gifts in place and on phone without; 16 unit tests; production build.

Not checked: the decks by ear, a real recording (only a test tone has been played), and real devices. The Archive is the heaviest place, about 540 draws and 1.4M triangles from its south end at medium detail because the floor is a mirror; the gifts add under 2% of that. Watch it on older phones.
