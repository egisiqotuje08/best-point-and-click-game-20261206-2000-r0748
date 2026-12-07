// test-chain.mjs — plays The Museum of Unsent Things headlessly:
// both cabinet routes, all three endings, memory branches, and the
// in-story failure answers. Run: node test-chain.mjs

import { createGameState, interact, useItemOn, choose, verbFor } from './game/js/puzzles.js';
import { endingRecapLines, odoEndingLine, odoGreeting } from './game/js/npc-memory.js';

let passed = 0, failed = 0;
function check(label, condition) {
  if (condition) { passed++; console.log(`  PASS ${label}`); }
  else { failed++; console.log(`  FAIL ${label}`); }
}
function sayText(effects) { return (effects.say || []).map(l => l.text).join(' '); }

// ---------- Route A: restore the name (truth) ----------
console.log('Route A — name route, truth stance, clock first, ending: sent');
{
  const s = createGameState();
  let e = interact(s, 'odo');
  check('first talk offers stance choice', e.choice && e.choice.id === 'stance');
  e = choose(s, 'stance', 'truth');
  check('stance remembered as truth', s.memory.stance === 'truth');
  check('odo remembers stance in greeting', odoGreeting(s.memory, s.flags).includes('record'));
  e = interact(s, 'clock');
  check('clock gives brass hand', s.inv.includes('hand') && s.flags.tookHand);
  check('first clue = clock', s.memory.firstClue === 'clock');
  e = interact(s, 'ledger');
  check('ledger reveals 4:17', sayText(e).includes('4:17') && s.flags.readLedger);
  check('first clue stays clock', s.memory.firstClue === 'clock');
  e = interact(s, 'cabinetAlcove');
  check('alcove flavour answers', sayText(e).includes('never sent'));
  e = interact(s, 'doorConservatory');
  check('door goes to conservatory', s.scene === 'conservatory');
  e = useItemOn(s, 'hand', 'dryingRack');
  check('failure: hand on rack answers in-story', sayText(e).includes('Thread mends'));
  e = interact(s, 'dryingRack');
  check('rack reveals the rule', s.flags.sawTear && sayText(e).includes('name — or a witness'));
  e = interact(s, 'paperTree');
  check('tree gives blue thread', s.inv.includes('thread'));
  e = interact(s, 'paperCrane');
  check('crane taken', s.inv.includes('crane'));
  e = interact(s, 'odo');
  check('odo offers crane choice', e.choice && e.choice.id === 'crane');
  e = choose(s, 'crane', 'giveCrane');
  check('crane given remembered', s.memory.crane === 'given' && !s.inv.includes('crane'));
  e = useItemOn(s, 'thread', 'dryingRack');
  check('thread mends signature, name revealed', s.flags.nameRevealed && sayText(e).includes('ODO VALE'));
  check('thread consumed into seam', !s.inv.includes('thread'));
  e = interact(s, 'doorArchive');
  check('door goes to archive', s.scene === 'archive');
  e = interact(s, 'cabinet');
  check('cabinet refuses before time set, names missing lock', !s.flags.cabinetOpen && sayText(e).includes('time lock'));
  e = useItemOn(s, 'hand', 'timeWheel');
  check('hand fits wheel', s.flags.handOnWheel);
  e = interact(s, 'timeWheel');
  check('wheel offers time choices', e.choice && e.choice.id === 'wheelTime');
  e = choose(s, 'wheelTime', 't945');
  check('wrong time fails in-story, hints 4:17', !s.flags.timeSet && sayText(e).includes('4:17'));
  e = choose(s, 'wheelTime', 't417');
  check('4:17 sets time lock', s.flags.timeSet);
  e = interact(s, 'cabinet');
  check('cabinet opens by name route', s.flags.cabinetOpen && s.memory.route === 'name');
  check('odo admits authorship', sayText(e).includes('I wrote it'));
  e = interact(s, 'cabinet');
  check('open cabinet offers ending choice', e.choice && e.choice.id === 'ending');
  e = choose(s, 'ending', 'sent');
  check('ending sent recorded', s.ended && s.memory.ending === 'sent');
  const recap = endingRecapLines(s.memory).join(' ');
  check('recap names stance, first clue, route, crane', recap.includes('on the record') && recap.includes('clock before the ledger') && recap.includes('restoring a name') && recap.includes('gave Odo the paper crane'));
  check('ending line is route-aware (signed)', odoEndingLine(s.memory).includes('Signed'));
}

// ---------- Route B: stand witness (mercy) ----------
console.log('Route B — witness route, privacy stance, ledger first, ending: private');
{
  const s = createGameState();
  interact(s, 'odo');
  choose(s, 'stance', 'privacy');
  interact(s, 'ledger');
  check('first clue = ledger', s.memory.firstClue === 'ledger');
  interact(s, 'clock');
  interact(s, 'doorConservatory');
  let e = useItemOn(s, 'thread', 'witnessBell');
  check('failure: thread on bell before reading rule', sayText(e).includes('Read it first') || sayText(e).includes('states this rule'));
  interact(s, 'paperTree');
  e = useItemOn(s, 'thread', 'witnessBell');
  check('failure: bell thread still gated by sawTear', !s.flags.threadOnBell);
  interact(s, 'dryingRack');
  e = interact(s, 'doorArchive');
  e = useItemOn(s, 'hand', 'witnessBell');
  check('failure: lever before thread answers in-story', sayText(e).includes('Thread, then brass'));
  e = useItemOn(s, 'thread', 'witnessBell');
  check('thread loops mute slot', s.flags.threadOnBell && sayText(e).includes('answer for it'));
  e = useItemOn(s, 'hand', 'witnessBell');
  check('hand lever moves bell silently', s.flags.bellMoved && sayText(e).includes('No sound'));
  e = interact(s, 'cabinet');
  check('cabinet opens by witness route, name stays sealed', s.flags.cabinetOpen && s.memory.route === 'witness' && !s.flags.nameRevealed);
  choose(s, 'ending', 'private');
  const recap = endingRecapLines(s.memory).join(' ');
  check('recap names privacy, ledger-first, witness', recap.includes('deserve privacy') && recap.includes('ledger before touching the clock') && recap.includes('standing witness'));
  check('ending line is stance-aware', odoEndingLine(s.memory).includes('understanding that before I did'));
}

// ---------- Route switching + third ending ----------
console.log('Route C — mend then unpick, switch to witness, ending: resealed');
{
  const s = createGameState();
  interact(s, 'odo'); choose(s, 'stance', 'truth');
  interact(s, 'ledger'); interact(s, 'clock'); interact(s, 'doorConservatory');
  interact(s, 'paperTree'); interact(s, 'dryingRack');
  useItemOn(s, 'thread', 'dryingRack');
  check('name mended first', s.flags.nameRevealed);
  let e = interact(s, 'dryingRack');
  check('mended rack offers unpick', e.choice && e.choice.id === 'unpick');
  e = choose(s, 'unpick', 'unpickThread');
  check('unpick returns thread, hides name', s.inv.includes('thread') && !s.flags.nameRevealed);
  interact(s, 'doorArchive');
  useItemOn(s, 'thread', 'witnessBell');
  useItemOn(s, 'hand', 'witnessBell');
  e = interact(s, 'cabinet');
  check('switched route still opens cabinet', s.flags.cabinetOpen && s.memory.route === 'witness');
  choose(s, 'ending', 'resealed');
  check('resealed ending recorded', s.memory.ending === 'resealed');
  check('resealed line remembers truth stance', odoEndingLine(s.memory).includes('record will show'));
}

// ---------- Failure answers + verbs ----------
console.log('Failures and verb cursor');
{
  const s = createGameState();
  interact(s, 'odo'); choose(s, 'stance', 'privacy');
  interact(s, 'clock'); interact(s, 'doorConservatory'); interact(s, 'paperTree');
  let e = useItemOn(s, 'thread', 'clock');
  check('failure: thread on clock', sayText(e).includes('holds a tear'));
  e = useItemOn(s, 'hand', 'ledger');
  check('failure: hand on ledger', sayText(e).includes('opens for eyes'));
  e = useItemOn(s, 'thread', 'timeWheel');
  check('failure: thread on wheel', sayText(e).includes('will not turn brass'));
  e = useItemOn(s, 'thread', 'cabinet');
  check('failure: thread on cabinet', sayText(e).includes('locks are elsewhere'));
  e = useItemOn(s, 'hand', 'cabinet');
  check('failure: hand on cabinet', sayText(e).includes('time and witness'));
  s.selected = 'thread';
  check('verb: mend with thread', verbFor(s, 'dryingRack') === 'Mend Torn Signature with Blue Thread');
  s.selected = 'hand';
  check('verb: fit hand on wheel', verbFor(s, 'timeWheel') === 'Fit Brass Hand on Time Wheel');
  s.selected = null;
  check('verb: talk to odo', verbFor(s, 'odo') === 'Talk to Odo');
  check('verb: take thread label', verbFor(s, 'paperTree') === 'Look at Paper Tree');
  // talkedTwice memory
  interact(s, 'odo');
  check('second talk remembered', s.memory.talkedTwice === true);
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
