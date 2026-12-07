// npc-memory.js — what Odo remembers about the player, and the recap
// sentences the ending speaks back. Pure data + text: no canvas, no DOM,
// so the Node test can verify every memory branch.

export function createMemory() {
  return {
    stance: null,        // 'truth' | 'privacy' — the Queue Hall choice
    firstClue: null,     // 'clock' | 'ledger' — whichever clue came first
    route: null,         // 'name' | 'witness' — how the cabinet opened
    crane: null,         // 'given' | 'kept' — the paper crane choice
    talkedTwice: false,  // player came back to talk a second time
    ending: null,        // 'sent' | 'private' | 'resealed'
  };
}

export function rememberFirstClue(memory, clue) {
  if (!memory.firstClue) memory.firstClue = clue;
  return memory.firstClue;
}

export function odoGreeting(memory, flags) {
  if (flags.cabinetOpen) return 'The cabinet stands open, Nera. Whatever happens next, it happens because you chose it.';
  if (memory.route === 'name') return 'You gave the letter its name back. I find I can breathe around it now.';
  if (memory.route === 'witness') return 'You stood witness for a name you never read. The archive counts that as courage.';
  if (flags.sawTear) return 'A name, or a witness. The archive wrote its rule plainly, once you know where to look.';
  if (flags.tookHand && flags.readLedger) return '4:17, and a hand to set it with. The Bell Archive is through the garden.';
  if (flags.tookHand) return 'Careful with that hand. The ledger desk remembers what time it fell.';
  if (flags.readLedger) return '4:17. The clock has been holding that minute for forty years.';
  if (memory.stance === 'truth') return 'Names on the record, you said. Then let us see whose name it is.';
  if (memory.stance === 'privacy') return 'Privacy, you said. The archive has a way for that too — it always has.';
  return 'The archive keeps what people could not bring themselves to send.';
}

export function odoRouteWarning(memory, route) {
  if (route === 'name') {
    return memory.stance === 'privacy'
      ? 'You spoke for privacy, Nera — and now you would mend the name back on? Be sure. It cannot be un-read.'
      : 'If you restore that name, it cannot be taken back. You said names belong on the record. Prove it kindly.';
  }
  return memory.stance === 'truth'
    ? 'You spoke for the record — and now you would witness instead of naming? The archive allows it. So do I.'
    : 'No name, then. Someone still has to stand here and answer for it. That would be you.';
}

export function endingRecapLines(memory) {
  const lines = [];
  lines.push(memory.stance === 'truth'
    ? 'You said names belong on the record.'
    : 'You said some things deserve privacy.');
  lines.push(memory.firstClue === 'clock'
    ? 'You found the clock before the ledger — hands first, paperwork after.'
    : 'You read the ledger before touching the clock — paperwork first, like a true archivist.');
  lines.push(memory.route === 'name'
    ? 'You opened the cabinet by restoring a name: Odo Vale, in blue thread.'
    : 'You opened the cabinet by standing witness, and the name stayed sealed.');
  if (memory.crane === 'given') lines.push('You gave Odo the paper crane. It sits on the ledger desk now.');
  if (memory.crane === 'kept') lines.push('You kept the paper crane. Odo said a courier should carry one light thing.');
  if (memory.talkedTwice) lines.push('You came back to talk when you did not have to. Odo noticed.');
  return lines;
}

export function odoEndingLine(memory) {
  const byEnding = {
    sent: memory.route === 'name'
      ? 'At last, it gets to be a letter and not a relic. Signed, this time. By me.'
      : 'At last, it gets to be a letter and not a relic. Sealed, as its writer wished — whoever that was.',
    private: memory.stance === 'privacy'
      ? 'Some words only need one reader. Thank you for understanding that before I did.'
      : 'Some words only need one reader. I argued for the record once. Tonight, I am glad you won.',
    resealed: memory.stance === 'truth'
      ? 'Not tonight, then. But the record will show we were here, and that we chose to wait.'
      : 'Not tonight, then. But we will not pretend it was never here. That much, privacy allows.',
  };
  return byEnding[memory.ending] || 'The archive keeps what people could not bring themselves to send.';
}

export function endingTitle(memory) {
  return { sent: 'ENDING — SENT', private: 'ENDING — ONE READER', resealed: 'ENDING — AWAITING DECISION' }[memory.ending] || 'ENDING';
}
