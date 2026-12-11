// Run: node --experimental-vm-modules verify.cjs
// Browser-free checks; no dependencies or build step.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const ALLOWED_POINTS = new Set([1, 2, 5, 8, 10]); // nudge, hint, clear, strong, exceptional

async function loadModule(name) {
  const mod = new vm.SourceTextModule(fs.readFileSync(name, 'utf8'));
  await mod.link(() => { throw new Error(`${name} must not import other modules`); });
  await mod.evaluate();
  return mod.namespace;
}

// Every effect points at a real pair and side, with an allowed value. On a
// tree question (one with `trees`), pairs outside those trees get side
// points only: 1 or 2. The opener has no `trees`; all its points count.
function checkQuestions(questions, pairIds) {
  const questionIds = new Set();
  for (const q of questions) {
    assert(!questionIds.has(q.id), `Duplicate question id ${q.id}`);
    questionIds.add(q.id);
    assert(q.options.length >= 2, `${q.id} needs at least two options`);
    if (q.trees) {
      assert(q.trees.length >= 1 && q.trees.every(t => pairIds.has(t)),
        `${q.id} names an unknown tree`);
    }
    for (const o of q.options) {
      assert(o.effects.length >= 1 && o.effects.length <= 3,
        `${q.id}/${o.id} must point at 1–3 sides`);
      const pairsHit = new Set();
      for (const e of o.effects) {
        assert(pairIds.has(e.pair), `${q.id}/${o.id} points at unknown pair ${e.pair}`);
        assert(e.side === 'face' || e.side === 'mirror', `${q.id}/${o.id} has bad side ${e.side}`);
        assert(ALLOWED_POINTS.has(e.points),
          `${q.id}/${o.id} gives ${e.points}; use 1, 2, 5, 8 or 10`);
        assert(!pairsHit.has(e.pair), `${q.id}/${o.id} gives points to both sides of ${e.pair}`);
        pairsHit.add(e.pair);
        if (q.trees && !q.trees.includes(e.pair)) {
          assert(e.points <= 2,
            `${q.id}/${o.id} gives ${e.pair} ${e.points}, but it's outside this question's trees: use a side point (1 or 2)`);
        }
      }
    }
  }
}

async function run() {
  // Every module must at least parse.
  for (const name of ['motivation.js', 'app.js']) {
    new vm.SourceTextModule(fs.readFileSync(name, 'utf8'));
  }

  const m = await loadModule('motivation.js');

  // The model: five pairs, each with a named face and mirror.
  assert.equal(m.pairs.length, 5, 'The model has five motivation pairs');
  const pairIds = new Set(m.pairs.map(p => p.id));
  assert.equal(pairIds.size, 5, 'Pair ids must be unique');
  const sideIds = m.pairs.flatMap(p => [p.face.id, p.mirror.id]);
  assert.equal(new Set(sideIds).size, 10, 'Face and mirror ids must be unique');
  for (const p of m.pairs) {
    assert(p.limit, `${p.id} needs the limit its face accepts`);
    for (const side of [p.face, p.mirror]) {
      assert(side.name && side.question, `${side.id} needs a name and a core question`);
    }
  }

  checkQuestions(m.questions, pairIds);

  // The checks must catch a tree question that gives an outside pair more
  // than a side point (1 or 2).
  const outsideTooHigh = [{
    id: 'X1', trees: ['justice'], options: [
      { id: 'a', effects: [{ pair: 'justice', side: 'face', points: 5 }] },
      { id: 'b', effects: [{ pair: 'control', side: 'face', points: 5 }] },
    ],
  }];
  assert.throws(() => checkQuestions(outsideTooHigh, pairIds), /side point/,
    'A tree question giving an outside pair 5 must be rejected');
  const outsideOk = [{ ...outsideTooHigh[0], options: [
    outsideTooHigh[0].options[0],
    { id: 'b', effects: [{ pair: 'control', side: 'face', points: 2 }] },
  ] }];
  checkQuestions(outsideOk, pairIds);

  // Every side has beliefs and a soft and a harsh example.
  for (const p of m.pairs) {
    for (const side of [p.face, p.mirror]) {
      assert(side.beliefs?.length >= 1, `${side.id} needs beliefs`);
      assert(side.examples?.soft?.length >= 1 && side.examples?.harsh?.length >= 1,
        `${side.id} needs a soft and a harsh example`);
    }
  }

  // Flow: every question is reachable, trees are real pairs, and a tree's
  // questions give that tree's pair tree points.
  const byId = new Map(m.questions.map(q => [q.id, q]));
  const inFlow = new Set(m.opener);
  for (const id of m.opener) assert(byId.has(id) && !byId.get(id).trees, `Opener ${id} must exist and have no trees`);
  for (const t of m.trees) {
    assert(pairIds.has(t.pair), `Tree for unknown pair ${t.pair}`);
    for (const id of [t.entry, ...t.deeper].filter(Boolean)) {
      assert(byId.has(id), `Tree ${t.pair} names unknown question ${id}`);
      assert(byId.get(id).trees?.includes(t.pair), `${id} is in the ${t.pair} tree but its trees don't say so`);
      inFlow.add(id);
    }
  }
  for (const q of m.questions) assert(inFlow.has(q.id), `${q.id} is never asked`);
  assert.deepEqual(m.trees.map(t => t.pair), ['good', 'justice', 'power', 'control', 'thrill'],
    'Trees run in the fixed order from SPEC.md');

  // Walking the flow.
  assert.equal(m.walk({}).next, 'R1', 'Everyone starts with the opener');
  const allIn = { R1: 'a', FGJ1: 'a', J2: 'a', P1: 'a' };
  const full = m.walk(allIn);
  assert.equal(full.next, null, 'A full set of answers finishes the quiz');
  assert.equal(new Set(full.asked).size, full.asked.length, 'A shared question is asked once');
  assert.deepEqual(full.asked, ['R1', 'FGJ1', 'J2', 'P1']);
  // Entry gating, on a small made-up bank.
  const gate = {
    pairs: m.pairs,
    opener: ['O'],
    trees: [{ pair: 'power', entry: 'E', deeper: ['D'] }],
    questions: [
      { id: 'O', options: [{ id: 'a', effects: [{ pair: 'power', side: 'face', points: 5 }] }, { id: 'b', effects: [{ pair: 'thrill', side: 'face', points: 5 }] }] },
      { id: 'E', trees: ['power'], options: [{ id: 'in', effects: [{ pair: 'power', side: 'face', points: 5 }] }, { id: 'out', effects: [{ pair: 'thrill', side: 'face', points: 2 }] }] },
      { id: 'D', trees: ['power'], options: [{ id: 'a', effects: [{ pair: 'power', side: 'mirror', points: 5 }] }, { id: 'b', effects: [{ pair: 'power', side: 'face', points: 5 }] }] },
    ],
  };
  assert.equal(m.walk({ O: 'a', E: 'in' }, gate).next, 'D', 'A clear entry answer goes deeper');
  assert.equal(m.walk({ O: 'a', E: 'out' }, gate).next, null, 'A light entry answer ends the tree');
  assert.deepEqual(m.walk({ O: 'a', E: 'out', D: 'a' }, gate).asked, ['O', 'E'],
    'Answers left off the path by a changed entry answer are ignored');

  // Scoring: tree points and side points.
  const atticus = { R1: 'a', FGJ1: 'a', J2: 'a', P1: 'g' };
  const r = m.scoreAnswers(atticus);
  assert.deepEqual(m.scoreAnswers(atticus), r, 'Same answers give the same result');
  assert.equal(r.pairs.control.face.available, 5,
    "Control's side hints in J2 and P1 don't add to its available points");
  const sideHint = m.scoreAnswers({ ...atticus, J2: 'c' });
  const noHint = m.scoreAnswers({ ...atticus, J2: 'a', R1: 'd' });
  const withHint = m.scoreAnswers({ ...atticus, J2: 'c', R1: 'd' });
  assert.equal(withHint.pairs.control.lean, noHint.pairs.control.lean, 'Side points never move the lean');
  assert(withHint.pairs.control.presence > noHint.pairs.control.presence, 'Side points add to presence');
  assert(sideHint.pairs.control.presence > 0, 'A side point alone gives some presence');
  assert(r.pairs.thrill.lowEvidence && r.pairs.control.lowEvidence,
    'Control and thrill have no trees yet: little evidence');

  // Early paragon checks: the justice pair is the only one with questions
  // enough to test. Atticus leads justice on its face; Inigo leans mirror.
  const sa = m.summarize(r);
  assert.equal(sa.leading, 'justice', 'Atticus leads the justice pair');
  assert(r.pairs.justice.lean < 0.5, 'Atticus lands on the justice face');
  const inigo = m.scoreAnswers({ R1: 'a', FGJ1: 'a', J2: 'b', P1: 'g' });
  assert(inigo.pairs.justice.lean > 0.5, 'Inigo lands on the vengeance mirror');

  // Comparison and summary text.
  const moved = m.compareResults(r, inigo).find(c => c.pair === 'justice');
  assert(moved.leanChange > 0, 'Moving from Atticus to Inigo moves justice toward the mirror');
  const text = m.summaryText('Test character', '2026-12-10', r);
  assert(text.includes('Test character') && text.includes('Seeker of justice'), 'Summary names the character and sides');

  console.log('verify.cjs: all checks passed');
}

run().catch(err => { console.error(err); process.exit(1); });
