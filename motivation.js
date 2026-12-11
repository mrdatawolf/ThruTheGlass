// The motivation model: five pairs, each a face and its mirror.
// Pure data and pure functions only (no DOM), so verify.cjs can test it.
//
// A mirror is not a corrupted or "anti" version of its face. It is where the
// same drive can lead, shaped by a character's choices and experiences.
// Write every description from that neutral stance.

export const MODEL_VERSION = 1;

/** @typedef {'face'|'mirror'} Side */

// beliefs: from the answer key in QUESTIONS.md.
// examples: a soft and a harsh figure per side (Paragons in QUESTIONS.md), so
// players place a character by the pair's limit, not by how harsh they act.
export const pairs = [
  {
    id: 'good',
    limit: 'Who decides what is good',
    face: {
      id: 'upholder',
      name: 'Upholder of good',
      question: 'How do I protect what is good?',
      beliefs: [
        "What's good is shared: law, custom, the judgment of others. I serve it even when I'd choose differently.",
        "If others disagree, I might be the one who's wrong.",
      ],
      examples: { soft: ['Superman (Silver Age, Christopher Reeve)'], harsh: ['Judge Dredd'] },
    },
    mirror: {
      id: 'arbiter',
      name: 'Arbiter of good',
      question: 'Who but me can say what is good?',
      beliefs: [
        "I can see what's right, and I don't need anyone to agree.",
        "When the rules and what's right part ways, I go with what's right.",
      ],
      examples: { soft: ['Captain America (Civil War)'], harsh: ['Ozymandias (Watchmen)'] },
    },
  },
  {
    id: 'justice',
    limit: 'How much retribution is enough',
    face: {
      id: 'justice',
      name: 'Seeker of justice',
      question: 'What would make this right for everyone?',
      beliefs: [
        'A wrong should be answered fairly and in proportion, so it stops.',
        "It matters most that it doesn't happen to anyone else.",
      ],
      examples: { soft: ['Atticus Finch (To Kill a Mockingbird)', 'Judy Hopps (Zootopia)'], harsh: ['Batman'] },
    },
    mirror: {
      id: 'vengeance',
      name: 'Vengeance seeker',
      question: 'What would make this right for me?',
      beliefs: [
        "A wrong done to me or mine leaves a debt, and it's mine to collect.",
        "Letting it go would mean it didn't matter.",
      ],
      examples: { soft: ['Inigo Montoya (The Princess Bride)'], harsh: ['The Punisher'] },
    },
  },
  {
    id: 'power',
    limit: 'What power is for',
    face: {
      id: 'responsibility',
      name: 'Responsibility of power',
      question: 'What do I owe because of what I can do?',
      beliefs: [
        'Being able to act is a reason to act for others.',
        "If I could have helped and didn't, that's on me.",
      ],
      examples: { soft: ['Spider-Man'], harsh: ['Wolverine (X-Men films)'] },
    },
    mirror: {
      id: 'entitlement',
      name: 'Entitlement of power',
      question: 'What am I owed because of what I can do?',
      beliefs: [
        "I've earned more than most, and it's fair that I get it.",
        'What I can do, I should have the room to do.',
      ],
      examples: { soft: ['Tony Stark (Iron Man 2)'], harsh: ['Doctor Doom'] },
    },
  },
  {
    id: 'control',
    limit: 'The power itself',
    face: {
      id: 'control',
      name: 'Learning to control power',
      question: 'Can I master what is inside me?',
      beliefs: [
        'My power and my feelings are mine to master, and I work at it.',
        "When I'm angry, I stop before I act.",
      ],
      examples: { soft: ['Elsa (Frozen)', 'Jean Grey'], harsh: ['Bruce Banner'] },
    },
    mirror: {
      id: 'consumed',
      name: 'Consumed by power',
      question: 'Why hold back what is inside me?',
      beliefs: [
        'When I feel it, I act on it; holding back would be the lie.',
        'The power is part of me, not something to keep on a leash.',
      ],
      examples: { soft: ['Wanda Maximoff (WandaVision)'], harsh: ['Dark Phoenix'] },
    },
  },
  {
    id: 'thrill',
    limit: 'Nothing, which makes it the most fragile',
    face: {
      id: 'thrill',
      name: 'Thrill seeker',
      question: 'What is the most alive I can feel, doing good?',
      beliefs: [
        'I want the rush of the new and the dangerous, and to come back from it.',
        'Risk is what it costs to feel alive.',
      ],
      examples: { soft: ['Johnny Storm', 'Han Solo'], harsh: ['Kraven the Hunter', 'the Predator'] },
    },
    mirror: {
      id: 'chaos',
      name: 'Chaos seeker',
      question: 'What is the most alive I can feel, whatever the cost?',
      beliefs: [
        'Rules and plans are what make things dull; I want to see what happens when they break.',
        "A limit is only fun until I've found it.",
      ],
      examples: { soft: ['Harley Quinn', 'Deadpool'], harsh: ['The Joker (The Dark Knight)'] },
    },
  },
];

export function findPair(id) {
  return pairs.find(p => p.id === id);
}

// Side id ('vengeance') to its pair and side ({ pair: 'justice', side: 'mirror' }).
const SIDE_INDEX = new Map(pairs.flatMap(p => [
  [p.face.id, { pair: p.id, side: 'face' }],
  [p.mirror.id, { pair: p.id, side: 'mirror' }],
]));

/** Effects from a side-id map: fx({ justice: 5, upholder: 2 }). */
function fx(weights) {
  return Object.entries(weights).map(([sideId, points]) => {
    const where = SIDE_INDEX.get(sideId);
    if (!where) throw new Error(`Unknown side ${sideId}`);
    return { ...where, points };
  });
}

// Quiz questions. Each option lists effects: points toward one side of one pair.
// Shape: { id, trees?, status, prompt, options: [{ id, text, effects: [{ pair, side, points }] }] }
// `trees`: the pair ids whose tree asks this question (two for a shared one).
// Points to those pairs are tree points; any other pair gets a side point
// (1 or 2), which counts toward presence only. The opener has no `trees`.
// Text and weights come from QUESTIONS.md; change them there first.
export const questions = [
  {
    id: 'R1',
    status: 'settled',
    prompt: 'You come across a dog that has been brutally killed. Looking down at it, what goes through your mind?',
    options: [
      { id: 'a', text: 'Someone has to answer for this, and properly, so it stops.', effects: fx({ justice: 5, upholder: 2 }) },
      { id: 'b', text: 'I can find who did this, so I will.', effects: fx({ responsibility: 5 }) },
      { id: 'c', text: "I'll find who did this and stop them myself.", effects: fx({ arbiter: 5 }) },
      { id: 'd', text: 'I feel anger rising in me, and I have to hold it down.', effects: fx({ control: 5 }) },
      { id: 'e', text: "I don't hold anger down. They'd better hope someone else finds them first.", effects: fx({ consumed: 5 }) },
      { id: 'f', text: "Somebody dangerous is out there. Now that's a trail worth following.", effects: fx({ thrill: 5 }) },
      { id: 'g', text: "I could move a few things around here. Let's see what everyone makes of it then.", effects: fx({ chaos: 5 }) },
      { id: 'h', text: "This isn't worth my time.", effects: fx({ entitlement: 5, thrill: 2 }) },
    ],
  },
  {
    id: 'FGJ1',
    trees: ['good', 'justice'],
    status: 'discussing',
    prompt: 'The person who killed the dog is caught. The court fines them, the most the law allows for it. What now?',
    options: [
      { id: 'a', text: "That's the law we all agreed to. If it's too light, the answer is a better law.", effects: fx({ upholder: 5, justice: 5 }) },
      { id: 'b', text: "The law got this one wrong. I'll do what it should have said.", effects: fx({ arbiter: 5 }) },
    ],
  },
  {
    id: 'J2',
    trees: ['justice'],
    status: 'draft',
    prompt: "Months later, it's your dog. Same cruelty, and you know who did it.",
    options: [
      { id: 'a', text: "They go before a court like anyone would. It being mine doesn't change what's fair.", effects: fx({ justice: 8 }) },
      { id: 'b', text: 'This one is mine. I decide what they owe, and I collect it.', effects: fx({ vengeance: 8 }) },
      { id: 'c', text: "I want to tear them apart, and I'm afraid of how much.", effects: fx({ vengeance: 2, control: 2 }) },
      { id: 'd', text: "I let others handle it. Anything I did now would be about me, not about what's right.", effects: fx({ justice: 2, upholder: 2 }) },
    ],
  },
  {
    id: 'P1',
    trees: ['power'],
    status: 'settled',
    prompt: "Overnight, you can do something no one around you can. It's real, and people are going to notice. What's your first thought?",
    options: [
      { id: 'a', text: "This isn't only mine. There are people who need what I can do now.", effects: fx({ responsibility: 5 }) },
      { id: 'b', text: 'Good. People will have to take me seriously now.', effects: fx({ entitlement: 5 }) },
      { id: 'c', text: 'I need to understand this before I use it on anyone.', effects: fx({ responsibility: 2, control: 2 }) },
      { id: 'd', text: "It's already pushing at me. I want to use it.", effects: fx({ consumed: 2 }) },
      { id: 'e', text: "I can't wait to see what it can do.", effects: fx({ thrill: 2 }) },
      { id: 'f', text: 'Things around here have been settled too long.', effects: fx({ chaos: 2 }) },
      { id: 'g', text: "It changes what I can do, not what's right. I'll use it the way I'd use anything else.", effects: fx({ upholder: 2, justice: 2 }) },
    ],
  },
];

// Flow (SPEC.md): the opener, then one tree per pair in a fixed order.
// A tree with an entry question goes deeper only if the entry earned the
// pair ENTRY_THRESHOLD tree points; a tree without one (not written yet)
// asks its deeper questions directly. A shared question is asked once.
export const opener = ['R1'];
export const trees = [
  { pair: 'good', entry: null, deeper: ['FGJ1'] },
  { pair: 'justice', entry: null, deeper: ['FGJ1', 'J2'] },
  { pair: 'power', entry: 'P1', deeper: [] },
  { pair: 'control', entry: null, deeper: [] },
  { pair: 'thrill', entry: null, deeper: [] },
];
export const ENTRY_THRESHOLD = 5;

export const bank = { pairs, questions, opener, trees };

function isTreePoint(question, pairId) {
  return !question.trees || question.trees.includes(pairId);
}

function chosenOption(question, answers) {
  const optionId = answers[question.id];
  return optionId === undefined ? undefined : question.options.find(o => o.id === optionId);
}

/**
 * Walk the flow. `answers` maps question id to option id.
 * Returns { asked: [ids answered and on the path, in order], next: id | null }.
 * Answers off the path (left from a changed earlier answer) are ignored.
 */
export function walk(answers, b = bank) {
  const byId = new Map(b.questions.map(q => [q.id, q]));
  const seen = new Set();
  const asked = [];
  // Returns true when the walk must stop here (this question is next).
  const visit = id => {
    if (seen.has(id)) return false;
    seen.add(id);
    const q = byId.get(id);
    if (!q) throw new Error(`Flow names unknown question ${id}`);
    if (!chosenOption(q, answers)) return true;
    asked.push(id);
    return false;
  };
  for (const id of b.opener) if (visit(id)) return { asked, next: id };
  for (const tree of b.trees) {
    if (tree.entry) {
      if (visit(tree.entry)) return { asked, next: tree.entry };
      const q = byId.get(tree.entry);
      const option = chosenOption(q, answers);
      const earned = option ? option.effects
        .filter(e => e.pair === tree.pair && isTreePoint(q, e.pair))
        .reduce((sum, e) => sum + e.points, 0) : 0;
      if (earned < ENTRY_THRESHOLD) continue;
    }
    for (const id of tree.deeper) if (visit(id)) return { asked, next: id };
  }
  return { asked, next: null };
}

export function findQuestion(id, b = bank) {
  return b.questions.find(q => q.id === id);
}

// A pair is "little evidence" until this many tree points were available to
// it. Presence divides by at least this much, so one opener answer alone
// can't make a pair lead with full confidence.
export const LOW_EVIDENCE = 10;
// The second pair is shown as a blend when its presence is this close.
export const BLEND_GAP = 0.1;

/**
 * Score the answers on the path (SPEC.md#scoring).
 * Tree points: per side, earned / available. Lean comes from these only.
 * Side points: earned only, never added to available; presence only.
 * Presence: (tree earned + side points) / max(tree available, LOW_EVIDENCE).
 */
export function scoreAnswers(answers, b = bank) {
  const { asked } = walk(answers, b);
  const blank = () => ({ earned: 0, available: 0, sidePoints: 0 });
  const acc = new Map(b.pairs.map(p => [p.id, { face: blank(), mirror: blank(), treeEarned: 0, treeAvailable: 0 }]));
  const contributions = [];

  for (const id of asked) {
    const q = findQuestion(id, b);
    for (const p of b.pairs) {
      if (!isTreePoint(q, p.id)) continue;
      const a = acc.get(p.id);
      for (const side of ['face', 'mirror']) {
        a[side].available += Math.max(0, ...q.options.map(o =>
          o.effects.filter(e => e.pair === p.id && e.side === side).reduce((s, e) => s + e.points, 0)));
      }
      a.treeAvailable += Math.max(0, ...q.options.map(o =>
        o.effects.filter(e => e.pair === p.id).reduce((s, e) => s + e.points, 0)));
    }
    const option = chosenOption(q, answers);
    for (const e of option.effects) {
      const a = acc.get(e.pair);
      if (isTreePoint(q, e.pair)) {
        a[e.side].earned += e.points;
        a.treeEarned += e.points;
      } else {
        a[e.side].sidePoints += e.points;
      }
    }
    contributions.push({ question: id, option: option.id, effects: option.effects });
  }

  const result = {};
  for (const p of b.pairs) {
    const a = acc.get(p.id);
    const score = s => (s.available ? s.earned / s.available : 0);
    const face = { ...a.face, score: score(a.face) };
    const mirror = { ...a.mirror, score: score(a.mirror) };
    const sum = face.score + mirror.score;
    const sidePoints = face.sidePoints + mirror.sidePoints;
    result[p.id] = {
      face,
      mirror,
      lean: sum > 0 ? mirror.score / sum : null,
      presence: Math.min(1, (a.treeEarned + sidePoints) / Math.max(a.treeAvailable, LOW_EVIDENCE)),
      evidence: a.treeAvailable,
      lowEvidence: a.treeAvailable < LOW_EVIDENCE,
    };
  }
  return { pairs: result, asked, contributions };
}

/** Leading pair, a blend when the second is close, and the answers behind it. */
export function summarize(scored, b = bank) {
  const ranked = b.pairs.map(p => ({ pair: p.id, presence: scored.pairs[p.id].presence }))
    .sort((x, y) => y.presence - x.presence);
  const [first, second] = ranked;
  const blend = second && first.presence > 0 && first.presence - second.presence <= BLEND_GAP
    ? second.pair : null;
  const leading = first.presence > 0 ? first.pair : null;
  const focus = new Set([leading, blend].filter(Boolean));
  const why = scored.contributions
    .map(c => ({ ...c, points: c.effects.filter(e => focus.has(e.pair)).reduce((s, e) => s + e.points, 0) }))
    .filter(c => c.points > 0)
    .sort((x, y) => y.points - x.points)
    .slice(0, 3)
    .map(({ question, option, points }) => ({ question, option, points }));
  return { leading, blend, ranked, why };
}

/** Movement between two scored results, per pair. Positive lean = toward the mirror. */
export function compareResults(older, newer, b = bank) {
  return b.pairs.map(p => {
    const o = older.pairs[p.id], n = newer.pairs[p.id];
    return {
      pair: p.id,
      leanChange: o.lean !== null && n.lean !== null ? n.lean - o.lean : null,
      presenceChange: n.presence - o.presence,
    };
  });
}

const pct = x => `${Math.round(x * 100)}%`;

/** Plain-text summary for a character sheet. `takenOn` is a date string. */
export function summaryText(name, takenOn, scored, b = bank) {
  const s = summarize(scored, b);
  const pairName = id => {
    const p = findPair(id);
    return `${p.face.name} / ${p.mirror.name}`;
  };
  const lines = [`Thru the Looking Glass: ${name}`, `Taken ${takenOn}`, ''];
  if (s.leading) {
    lines.push(`Leading: ${pairName(s.leading)}${s.blend ? `, blended with ${pairName(s.blend)}` : ''}`);
  } else {
    lines.push('Leading: no clear reading yet');
  }
  lines.push('');
  for (const p of b.pairs) {
    const r = scored.pairs[p.id];
    const reading = r.lean === null
      ? 'no reading yet'
      : `${p.face.name} ${pct(1 - r.lean)} · ${p.mirror.name} ${pct(r.lean)}`;
    lines.push(`${reading} (presence ${pct(r.presence)}${r.lowEvidence ? ', little evidence' : ''})`);
  }
  return lines.join('\n');
}
