// puzzles.js — the story puzzle chain as a pure state machine: the
// stance choice, the 4:17 clue, and the cabinet's two routes (restore
// the name, or stand witness). No canvas, no DOM — main.js renders the
// effects this returns, and the Node test plays the whole chain.

import { createMemory, rememberFirstClue, odoGreeting, odoRouteWarning } from './npc-memory.js';

export const ITEM_NAMES = {
  hand: 'Brass Minute-Hand',
  thread: 'Blue Paper-Thread',
  crane: 'Paper Crane',
};

export const CORRECT_WHEEL_MINUTES = 4 * 60 + 17; // 4:17, from the ledger

export function createGameState() {
  return {
    scene: 'hall',
    inv: [],
    selected: null,
    flags: {
      metOdo: false, readLedger: false, tookHand: false, tookThread: false,
      sawTear: false, craneTaken: false, handOnWheel: false, wheelMinutes: 0,
      timeSet: false, threadOnSeam: false, nameRevealed: false,
      threadOnBell: false, handAsLever: false, bellMoved: false,
      cabinetOpen: false, ending: null,
    },
    memory: createMemory(),
    ended: false,
  };
}

const say = (...lines) => lines.map(([who, text]) => ({ who, text }));
const fx = (extra) => ({ say: [], choice: null, goto: null, sound: null, ...extra });

export function verbFor(state, hotspotId) {
  const f = state.flags;
  const sel = state.selected;
  if (sel) {
    if (sel === 'thread' && hotspotId === 'dryingRack') return 'Mend Torn Signature with Blue Thread';
    if (sel === 'hand' && hotspotId === 'timeWheel') return 'Fit Brass Hand on Time Wheel';
    if (sel === 'thread' && hotspotId === 'witnessBell') return 'Loop Blue Thread through Mute Slot';
    if (sel === 'hand' && hotspotId === 'witnessBell') return 'Use Brass Hand as Bell Lever';
    if (sel === 'crane' && hotspotId === 'odo') return 'Give Paper Crane to Odo';
    const short = { odo: 'Odo', clock: 'Stopped Clock', ledger: 'Ledger', cabinet: 'Letter Cabinet', timeWheel: 'Time Wheel', witnessBell: 'Witness Bell', dryingRack: 'Torn Signature', paperTree: 'Paper Tree', chute: 'Outbound Chute', cabinetAlcove: 'Sealed Letter' }[hotspotId] || 'that';
    return `Use ${ITEM_NAMES[sel]} on ${short}`;
  }
  switch (hotspotId) {
    case 'odo': return 'Talk to Odo';
    case 'clock': return f.tookHand ? 'Look at Stopped Clock' : 'Take Brass Minute-Hand';
    case 'ledger': return 'Read Accession Ledger';
    case 'cabinetAlcove': return 'Look at Sealed Letter';
    case 'envelopes': return 'Read Hanging Envelopes';
    case 'doorConservatory': return 'Go to Paper Conservatory';
    case 'paperTree': return f.tookThread ? 'Look at Paper Tree' : 'Take Blue Paper-Thread';
    case 'dryingRack': return f.threadOnSeam ? 'Read Mended Signature' : 'Look at Torn Signature';
    case 'paperCrane': return 'Take Paper Crane';
    case 'doorHall': return 'Go to Queue Hall';
    case 'doorArchive': return 'Go to Bell Archive';
    case 'timeWheel': return f.handOnWheel ? 'Turn Time Wheel' : 'Look at Time Wheel';
    case 'cabinet': return f.cabinetOpen ? 'Decide the Letter’s Fate' : 'Try Letter Cabinet';
    case 'witnessBell': return 'Look at Witness Bell';
    case 'chute': return f.cabinetOpen ? 'Decide the Letter’s Fate' : 'Look at Outbound Chute';
    default: return 'Look';
  }
}

export function interact(state, hotspotId) {
  const f = state.flags;
  switch (hotspotId) {
    case 'odo': return talkToOdo(state);
    case 'clock': {
      if (!f.tookHand) {
        f.tookHand = true; state.inv.push('hand');
        const first = rememberFirstClue(state.memory, 'clock');
        return fx({ sound: 'take', say: say(
          ['Nera', 'The minute-hand is loose. It comes away in my fingers — brass, warm from the lamplight.'],
          ['Odo', first === 'clock' ? 'Hands first, paperwork after. Forty years that hand has waited for someone impatient.' : 'There. Now the wheel in the Bell Archive has something to turn with.'],
        ) });
      }
      return fx({ say: say(['Nera', 'Stopped at 4:17. The hour hand still points; only the minute-hand was ever loose.']) });
    }
    case 'ledger': {
      const first = !f.readLedger;
      f.readLedger = true;
      if (first) rememberFirstClue(state.memory, 'ledger');
      return fx({ sound: 'paper', say: say(
        ['Nera', 'Accession ledger, last entry: “One letter, unsent. Filed 4:17. Sender withheld.”'],
        ['Odo', first && state.memory.firstClue === 'ledger' ? 'Paperwork first. You would have made a fine archivist, Nera.' : '4:17. The clock has been holding that minute for forty years.'],
      ) });
    }
    case 'cabinetAlcove':
      return fx({ say: say(
        ['Nera', 'Behind glass: one envelope, wax-sealed, no name. It has been “never sent” longer than I have been alive.'],
        ['Odo', 'Its cabinet waits in the Bell Archive, past the paper garden. Glass is for looking. Brass is for deciding.'],
      ) });
    case 'envelopes':
      return fx({ say: say(['Nera', 'Envelopes hung like laundry: apologies, confessions, one marriage proposal addressed to “the lady with the green bicycle.” None of them sent. All of them kept.']) });
    case 'doorConservatory': state.scene = 'conservatory'; return fx({ goto: 'conservatory', sound: 'door' });
    case 'doorHall': state.scene = 'hall'; return fx({ goto: 'hall', sound: 'door' });
    case 'doorArchive': state.scene = 'archive'; return fx({ goto: 'archive', sound: 'door' });
    case 'paperTree': {
      if (!f.tookThread) {
        f.tookThread = true; state.inv.push('thread');
        return fx({ sound: 'take', say: say(
          ['Nera', 'Blue thread grows here like fruit. It comes away with a soft paper sigh.'],
          ['Odo', 'Thread from the paper tree. It holds a tear without pretending the page was never torn.'],
        ) });
      }
      return fx({ say: say(['Nera', 'The tree grows letters that were never written. Its leaves rustle in almost-words.']) });
    }
    case 'dryingRack': {
      if (f.threadOnSeam) {
        return fx({ say: say(
          ['Nera', 'Blue stitches cross the tear. The signature reads, plain as print: ODO VALE.'],
          ['Odo', 'Yes. I wrote it. I thought silence would be kinder. It was only quieter.'],
        ), choice: { id: 'unpick', options: [{ id: 'keepMended', label: 'Leave the name mended' }, { id: 'unpickThread', label: 'Unpick the thread (take it back)' }] } });
      }
      f.sawTear = true;
      return fx({ sound: 'paper', say: say(
        ['Nera', 'A signature strip, torn through the name. Beneath it, the archive’s rule, in faded ink: “The archive accepts a name — or a witness.”'],
        ['Odo', 'A missing name. A date: 4:17. Mend the tear with blue thread and the name returns — or loop the thread through the witness bell, and answer for the letter yourself.'],
      ) });
    }
    case 'paperCrane': {
      if (!f.craneTaken) {
        f.craneTaken = true; state.inv.push('crane');
        return fx({ sound: 'take', say: say(['Nera', 'A paper crane, folded from a discarded draft. Someone here folds when they are nervous.']) });
      }
      return fx({ say: say(['Nera', 'The sill is empty now, except for a ring of dust shaped like a small bird.']) });
    }
    case 'timeWheel': {
      if (!f.handOnWheel) {
        return fx({ say: say(
          ['Nera', 'A brass wheel with a hub shaped for a minute-hand. Without one, it only dreams of turning.'],
          ['Odo', 'The stopped clock in the Queue Hall keeps a loose hand. Everything here waits for something kept elsewhere.'],
        ) });
      }
      return fx({ say: say(['Nera', 'The wheel turns under the fitted hand. Set it to the filing time and the time lock should listen.']),
        choice: { id: 'wheelTime', options: [
          { id: 't300', label: 'Set the wheel to 3:00' },
          { id: 't417', label: 'Set the wheel to 4:17' },
          { id: 't945', label: 'Set the wheel to 9:45' },
          { id: 't1200', label: 'Set the wheel to 12:00' },
          { id: 'takeHandBack', label: 'Take the hand back' },
        ] } });
    }
    case 'cabinet': return tryCabinet(state);
    case 'witnessBell': {
      if (f.bellMoved) return fx({ say: say(['Nera', 'The bell rests at a new angle. It said everything it needed to, without a sound.']) });
      if (f.threadOnBell && f.handAsLever) return moveBell(state);
      return fx({ say: say(
        ['Nera', 'A great bell with a slot cut through its mute band. It makes no sound — that is the point of it.'],
        ['Odo', f.sawTear ? 'Thread through the mute slot, then a lever. A witness does not need to be loud. A witness needs to be present.' : 'The drying rack in the garden explains this bell better than I can. Rules read best where they are written.'],
      ) });
    }
    case 'chute': {
      if (f.cabinetOpen) return endingChoice(state);
      return fx({ say: say(['Nera', 'The outbound chute: daylight at the end of a brass throat. Nothing goes out until the cabinet opens.']) });
    }
    default:
      return fx({ say: say(['Nera', 'Nothing answers there — yet.']) });
  }
}

function talkToOdo(state) {
  const f = state.flags, m = state.memory;
  if (!f.metOdo) {
    f.metOdo = true;
    return fx({ say: say(
      ['Odo', 'You came back, Nera. The archive keeps what people could not bring themselves to send.'],
      ['Odo', 'This one has been waiting longer than I have. Its cabinet wants a name, or a witness — and I am too close to it to be either.'],
      ['Nera', 'Why not open it yourself?'],
      ['Odo', 'Because a letter can be a door. It can also be a window with no curtains. Tell me, courier: what should an archive do with a name?'],
    ), choice: { id: 'stance', options: [
      { id: 'truth', label: '“Names belong on the record.”' },
      { id: 'privacy', label: '“Some things deserve privacy.”' },
    ] } });
  }
  if (state.inv.includes('crane') && !m.crane) {
    return fx({ say: say(
      ['Odo', odoGreeting(m, f)],
      ['Odo', 'You found my crane. I fold them when the quiet gets loud.'],
    ), choice: { id: 'crane', options: [
      { id: 'giveCrane', label: 'Give Odo the paper crane' },
      { id: 'keepCrane', label: 'Keep the paper crane' },
    ] } });
  }
  if (m.stance && !m.talkedTwice) m.talkedTwice = true;
  const extra = m.talkedTwice && !f.cabinetOpen
    ? [['Odo', 'You came back to talk when you did not have to. People rarely do. I notice such things; it is most of my job.']]
    : [];
  return fx({ say: say(['Odo', odoGreeting(m, f)], ...extra) });
}

function tryCabinet(state) {
  const f = state.flags;
  if (f.cabinetOpen) return endingChoice(state);
  const nameReady = f.nameRevealed && f.timeSet;
  const witnessReady = f.bellMoved;
  if (nameReady || witnessReady) {
    f.cabinetOpen = true;
    state.memory.route = nameReady ? 'name' : 'witness';
    const lines = nameReady
      ? say(['Nera', 'Time lock: 4:17. Name lock: ODO VALE, stitched in blue. The cabinet sighs open.'],
            ['Odo', 'I wrote it forty years ago, to someone whose name I will still not say aloud. Open it gently, Nera. It has waited politely.'])
      : say(['Nera', 'The bell moved in silence, and the cabinet heard it. The witness lock turns. The cabinet sighs open.'],
            ['Odo', 'You heard it, even without sound. That counts. The name stays sealed — and the letter is free anyway.']);
    return fx({ sound: 'open', say: lines });
  }
  const missing = [];
  if (!f.timeSet && !f.bellMoved) missing.push('the time lock (a hand, set to the filing time) or the witness lock (the silent bell)');
  if (f.timeSet && !f.nameRevealed) missing.push('a name — the torn signature in the garden, mended with blue thread');
  if (!f.sawTear && !f.bellMoved) missing.push('knowledge: the drying rack in the garden states the rule');
  return fx({ say: say(
    ['Nera', 'Two locks, both patient. The cabinet wants: ' + (missing.join('; ') || 'one of its two keys, finished') + '.'],
    ['Odo', 'A name, or a witness. The archive is strict, but it is not cruel. Both ways are real ways.'],
  ) });
}

function moveBell(state) {
  const f = state.flags;
  f.bellMoved = true;
  return fx({ sound: 'bell', say: say(
    ['Nera', 'The lever draws down. The great bell swings — and the whole archive feels it move, the way you feel a held breath released. No sound at all.'],
    ['Odo', 'There. Witnessed. Try the cabinet now, Nera. It knows your name, even if it never learns mine.'],
  ) });
}

function endingChoice(state) {
  return fx({ say: say(
    ['Odo', 'The letter is out of the dark. What it becomes next is the last decision, and it is yours to make with me watching.'],
  ), choice: { id: 'ending', options: [
    { id: 'sent', label: 'Send the letter' },
    { id: 'private', label: 'Keep it private — one reader' },
    { id: 'resealed', label: 'Reseal it — not tonight' },
  ] } });
}

export function useItemOn(state, itemId, hotspotId) {
  const f = state.flags;
  const fail = (neral, odoLine) => fx({ sound: 'fail', say: say(['Nera', neral], ...(odoLine ? [['Odo', odoLine]] : [])) });
  // --- the two routes' real steps ---
  if (itemId === 'thread' && hotspotId === 'dryingRack') {
    if (!f.sawTear) return fail('Thread first, questions later? No — look at the tear before mending it. The rack deserves a reading.', 'Rules read best where they are written. Look first, mend second.');
    if (f.threadOnBell) return fail('The thread is looped through the witness bell. One thread, two loyalties — I would have to take it back first.');
    f.threadOnSeam = true; f.nameRevealed = true;
    state.inv = state.inv.filter(i => i !== 'thread'); state.selected = null;
    return fx({ sound: 'mend', say: say(
      ['Odo', odoRouteWarning(state.memory, 'name')],
      ['Nera', 'Blue stitches cross the tear, neat as a signature’s shadow. The name surfaces: ODO VALE.'],
      ['Odo', 'Yes. I wrote it. I thought silence would be kinder. It was only quieter. Now the time lock: the wheel, at 4:17.'],
    ) });
  }
  if (itemId === 'hand' && hotspotId === 'timeWheel') {
    if (f.handAsLever) return fail('The hand is the bell’s lever now. One hand, two loyalties — the bell would have to give it back.');
    f.handOnWheel = true;
    state.inv = state.inv.filter(i => i !== 'hand'); state.selected = null;
    return fx({ sound: 'fit', say: say(
      ['Nera', 'The brass hand seats into the hub with a small, satisfied click.'],
      ['Odo', 'Turn it to the filing time. The ledger remembers, even if the clock cannot.'],
    ) });
  }
  if (itemId === 'thread' && hotspotId === 'witnessBell') {
    if (!f.sawTear) return fail('Thread through a bell’s slot, on a guess? The drying rack states this rule. Read it first.', 'The garden keeps the instructions. I keep only the regrets.');
    if (f.threadOnSeam) return fail('The thread is stitching the signature shut — open. It cannot also loop the bell. Unpick it first, if your heart has changed.');
    f.threadOnBell = true;
    state.inv = state.inv.filter(i => i !== 'thread'); state.selected = null;
    return fx({ sound: 'thread', say: say(
      ['Odo', odoRouteWarning(state.memory, 'witness')],
      ['Nera', 'Blue thread loops through the mute slot and ties off with a courier’s knot. The bell looks… attended to.'],
      ['Odo', 'Now it wants a lever. Brass, ideally. The kind a stopped clock might lend.'],
    ) });
  }
  if (itemId === 'hand' && hotspotId === 'witnessBell') {
    if (!f.threadOnBell) return fail('A lever with nothing to move. The mute slot wants thread first — the rack’s rule said so.', 'Order matters in archives, Nera. Thread, then brass. Witness, then weight.');
    if (f.handOnWheel) return fail('The hand is on the time wheel. Take it back first, if the bell is your road.');
    f.handAsLever = true;
    state.inv = state.inv.filter(i => i !== 'hand'); state.selected = null;
    const moved = moveBell(state);
    moved.say = [{ who: 'Nera', text: 'The brass hand fits the bell’s lever socket like it was filed there.' }, ...moved.say];
    return moved;
  }
  if (itemId === 'crane' && hotspotId === 'odo') {
    state.memory.crane = 'given';
    state.inv = state.inv.filter(i => i !== 'crane'); state.selected = null;
    return fx({ sound: 'paper', say: say(['Odo', 'For me? Then it goes on the ledger desk, where the light is. A courier’s gift. I will remember the hands it came from.']) });
  }
  // --- in-story failures: every wrong pairing answers, none is a dead end ---
  if (itemId === 'hand' && hotspotId === 'ledger') return fail('The ledger is paper. The hand is brass. The archive frowns on forcing either.', 'Read it, Nera. It opens for eyes, not levers.');
  if (itemId === 'thread' && hotspotId === 'clock') return fail('Blue thread on a stopped clock. Thread holds a tear — not time.', 'The clock wants its hand back, or wants nothing. Thread is for the garden’s wound.');
  if (itemId === 'hand' && hotspotId === 'dryingRack') return fail('The hand would tear the strip worse. Thread mends; brass does not.', 'Gently. That strip is the only copy of a name I have left.');
  if (itemId === 'thread' && hotspotId === 'timeWheel') return fail('Thread will not turn brass. The wheel wants its hand — the stopped clock keeps one.', 'Everything here waits for something kept elsewhere. You are the elsewhere, courier.');
  if (itemId === 'thread' && hotspotId === 'cabinet') return fail('Thread on cold brass does nothing. Mend the signature, or loop the bell’s mute slot — the locks are elsewhere, the letter is here.', 'The cabinet is the destination, Nera. The garden and the bell are the roads.');
  if (itemId === 'hand' && hotspotId === 'cabinet') return fail('The cabinet has no socket for a hand. Its locks are time and witness — the wheel and the bell.', 'Brass opens nothing by knocking, here. Set the time, or move the silence.');
  if (itemId === 'crane' && hotspotId === 'chute') return fail('The crane is not mail. It is a nervous man’s handwriting, folded. Some things are kept, not sent.');
  if (itemId === 'hand' && hotspotId === 'paperTree') return fail('Brass against a paper tree. The tree gives thread; it does not take payment.');
  if (itemId === 'thread' && hotspotId === 'paperTree') return fail('The tree already gave this thread. It does not need it back — trees here are generous that way.');
  return fail(`The ${ITEM_NAMES[itemId]} does not belong there. The archive keeps its things in their places — and its places in their stories.`);
}

export function choose(state, choiceId, optionId) {
  const f = state.flags, m = state.memory;
  if (choiceId === 'stance') {
    m.stance = optionId;
    return fx({ sound: 'chime', say: say(['Odo', optionId === 'truth'
      ? 'Names on the record. I will remember which side of the envelope you stand on. The clock and the ledger are your first witnesses.'
      : 'Privacy, then. I will remember which side of the envelope you stand on. The archive has a way for that — the garden will show you.']) });
  }
  if (choiceId === 'crane') {
    m.crane = optionId === 'giveCrane' ? 'given' : 'kept';
    if (m.crane === 'given') state.inv = state.inv.filter(i => i !== 'crane');
    return fx({ sound: 'paper', say: say(['Odo', m.crane === 'given'
      ? 'For me? Then it goes on the ledger desk, where the light is. I will remember the hands it came from.'
      : 'Keep it, then. A courier should carry one light thing. I will remember that you chose to carry it.']) });
  }
  if (choiceId === 'unpick') {
    if (optionId === 'unpickThread') {
      f.threadOnSeam = false; f.nameRevealed = false;
      state.inv.push('thread');
      return fx({ sound: 'paper', say: say(['Nera', 'The stitches come out one by one. The name folds back into the tear — unread, but not unknown. The thread is mine again.'], ['Odo', 'A heart may change roads. The archive allows it. I am learning to.']) });
    }
    return fx({ say: say(['Odo', 'Leave it mended, then. Some names look better with blue in them.']) });
  }
  if (choiceId === 'wheelTime') {
    if (optionId === 'takeHandBack') {
      f.handOnWheel = false; f.timeSet = false;
      state.inv.push('hand');
      return fx({ sound: 'fit', say: say(['Nera', 'The hand comes back off the hub. The wheel forgets the time, politely.']) });
    }
    const minutes = { t300: 180, t417: CORRECT_WHEEL_MINUTES, t945: 585, t1200: 720 }[optionId];
    f.wheelMinutes = minutes;
    if (minutes === CORRECT_WHEEL_MINUTES) {
      f.timeSet = true;
      return fx({ sound: 'lock', say: say(
        ['Nera', '4:17. Somewhere inside the cabinet, a lock the size of a thimble turns over and sleeps soundly.'],
        ['Odo', f.nameRevealed ? 'Time and name. Try the cabinet, Nera.' : 'The time lock listens. It still wants its other half: a name, mended in blue — or a witness, if your road bends.'],
      ) });
    }
    f.timeSet = false;
    return fx({ sound: 'fail', say: say(
      ['Nera', 'The wheel turns, considers, and does nothing at all. Wrong minute.'],
      ['Odo', f.readLedger ? '4:17, Nera. The ledger remembers, even if the clock cannot.' : 'The filing time is written somewhere. The ledger desk in the Queue Hall keeps every minute this place ever owed.'],
    ) });
  }
  if (choiceId === 'ending') {
    f.ending = optionId; m.ending = optionId; state.ended = true;
    return fx({ sound: 'ending', say: [] });
  }
  return fx({});
}
