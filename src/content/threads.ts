// The thread graph: what each place gives, what it needs, and what understanding it says. Pure data.
import type { PlaceId } from './ring';

export type BubbleId = 'house' | 'tune' | 'lights' | 'key' | 'seed' | 'picture';
export type UnderstandingId = 'expected' | 'listening' | 'onething' | 'standing' | 'kept' | 'away' | 'here' | 'between';

export interface Bubble { id: BubbleId; name: string; line: string; from: PlaceId; opens: string }
export const BUBBLES: Record<BubbleId, Bubble> = {
  house: { id: 'house', name: 'A house with one window lit', from: 'arrival', opens: 'arrival.lantern',
    line: 'It weighs almost nothing. In one window, someone has left a light on.' },
  tune: { id: 'tune', name: 'A tune with a note missing', from: 'house', opens: 'garden.piano',
    line: 'It plays, stops where a note should be, waits politely, and carries on.' },
  lights: { id: 'lights', name: 'Three lights that hum', from: 'garden', opens: 'observatory.lamp',
    line: 'They keep the same distance from each other, however you turn them.' },
  key: { id: 'key', name: 'A key drawn in stars', from: 'observatory', opens: 'archive.cabinet',
    line: 'It is only a key from here. From anywhere else it is seven unrelated stars.' },
  seed: { id: 'seed', name: 'A seed that was kept', from: 'archive', opens: 'unseen.bed',
    line: 'Folded in paper, folded again. Somebody meant to come back for this.' },
  picture: { id: 'picture', name: 'A picture of someone walking', from: 'unseen', opens: 'elsewhere.frame',
    line: 'A path, some trees, a small figure seen from behind. You know that coat.' },
};

export interface Understanding { id: UnderstandingId; place: PlaceId | 'between'; title: string; lines: string[]; gives?: BubbleId }
export const ORDER: UnderstandingId[] = ['expected', 'listening', 'onething', 'standing', 'kept', 'away', 'here', 'between'];
export const UNDERSTANDINGS: Record<UnderstandingId, Understanding> = {
  expected: { id: 'expected', place: 'arrival', title: 'You were expected',
    lines: ['Nobody leaves one light on by accident.', 'This place didn’t wake up when you arrived. It was already waiting.'] },
  listening: { id: 'listening', place: 'house', gives: 'tune', title: 'The house was listening',
    lines: ['You didn’t find the way through. You made two versions of a room agree, and the way was there.', 'That speck of light in the model, keeping pace with you. It has been there since you walked in.'] },
  onething: { id: 'onething', place: 'garden', gives: 'lights', title: 'One thing at a time',
    lines: ['Seven chords, and not once did you have to start again.', 'One note moved. The other two held the door.'] },
  standing: { id: 'standing', place: 'observatory', gives: 'key', title: 'Where you were standing',
    lines: ['None of these lights are anywhere near each other.', 'They made a picture because of where you stood. Someone else would have seen a mess.'] },
  kept: { id: 'kept', place: 'archive', gives: 'seed', title: 'Kept',
    lines: ['Five little things, and the same small leaf scratched into every one.', 'Somebody has been in all these rooms before you. Not to hide things. To check that the lights worked.'] },
  away: { id: 'away', place: 'unseen', gives: 'picture', title: 'What grows when no one is watching',
    lines: ['They were never shy. Nobody had looked away for long enough.', 'Some of the best things about a person happen while they think no one has noticed.'] },
  here: { id: 'here', place: 'elsewhere', title: 'There was no elsewhere',
    lines: ['Every one of these rooms was the same room.', 'What changed was how closely you were paying attention.'] },
  between: { id: 'between', place: 'between', title: 'The place between everything',
    lines: ['Seven notes. You have been walking along them, one at a time, the whole way round.', 'It was never seven places. It was one thing, seen from seven sides.'] },
};

/** Hands-on goals inside places: all steps must be done for the goal to complete. */
export const GOALS = {
  mirrors: ['m1', 'm2'],
  room: ['fire', 'clock', 'painting'],
  chords: ['0', '1', '2', '3', '4', '5', '6'],
  alignments: ['house', 'willow', 'key'],
  marks: ['can', 'spool', 'fork', 'cloth', 'tag'],
  shy: ['0', '1', '2', '3', '4'],
  rooms: ['0', '1', '2', '3'],
  notes: ['0', '1', '2', '3', '4', '5', '6'],
} as const;
export type GoalId = keyof typeof GOALS;

/** Three hints per open question, from a nudge to an answer. */
export const HINTS: { when: UnderstandingId; need?: string; lines: [string, string, string] }[] = [
  { when: 'expected', need: 'goal:mirrors', lines: ['There is a coin of sunlight on the floor of the glasshouse, and it looks lost.', 'The brass mirrors still turn. Light goes where it’s sent.', 'Turn the first mirror until its beam meets the second, then turn the second until the light lands on the trunk.'] },
  { when: 'expected', lines: ['You are holding something with a house in it.', 'By the gate to the right of the glasshouse, a lantern has a house-shaped space where its flame should be.', 'Tap the bubble to hold it, then tap the lantern at the gate.'] },
  { when: 'listening', lines: ['The model in the glass case is very accurate. The room isn’t.', 'Three things differ: the hearth, the clock, and the picture over the drawers.', 'Tap the hearth, the clock and the picture in the real room until each one matches the model.'] },
  { when: 'onething', need: 'bubble:tune', lines: ['The piano in the clearing has been waiting for a note.', 'You carried a tune out of the house.', 'Hold the tune, and tap the piano.'] },
  { when: 'onething', lines: ['Three stones are singing. Seven flowers are listening.', 'Take one note away and put another in its place. When three belong together, a flower opens.', 'Swap one stone at a time, usually for the one beside it. Going round, each chord is a single step from the last.'] },
  { when: 'standing', need: 'bubble:lights', lines: ['It’s very dark in here for a room about light.', 'The lamp in the middle of the floor is empty. You are carrying three.', 'Hold the three lights, and tap the lamp.'] },
  { when: 'standing', lines: ['The glass is scattered. Perhaps only from here.', 'The stone floor is worn in three places. Someone stood there a long time.', 'Stand on a worn patch and turn slowly until the glints fall into line.'] },
  { when: 'kept', need: 'bubble:key', lines: ['The cabinet has seven tiny holes where a keyhole should be.', 'You have seen seven points arranged like that.', 'Hold the key drawn in stars, and tap the cabinet.'] },
  { when: 'kept', lines: ['They’re ordinary little things. Pick one up.', 'Turn each one all the way round. The mark is never on the side facing you.', 'Drag to turn an object until a small leaf shows, and let it rest there.'] },
  { when: 'away', need: 'bubble:seed', lines: ['One bed has been dug and left empty.', 'You’ve been carrying what goes there.', 'Hold the seed, and tap the bare bed.'] },
  { when: 'away', lines: ['The big buds close when you stare.', 'Go close, then look at something else. Keep them at the edge of your eye.', 'Stand near a bud with your back to it for a few moments. You’ll hear it open.'] },
  { when: 'here', need: 'goal:rooms', lines: ['Every doorway looks the same. So does nearly everything else.', 'Look down. The reflection isn’t quite the same as the room.', 'One lamp in the floor’s reflection is gold. Walk through the doorway above it, four times.'] },
  { when: 'here', lines: ['There is a frame with nothing in it.', 'You are carrying a picture.', 'Hold the picture, and tap the frame.'] },
  { when: 'between', lines: ['There is a way into the middle now, from everywhere.', 'Every place has an inner side. A path starts there.', 'Walk to the willow. Touch each of the seven lights in its branches.'] },
];
