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

  // Questions: every effect must point at a real pair and side.
  const questionIds = new Set();
  for (const q of m.questions) {
    assert(!questionIds.has(q.id), `Duplicate question id ${q.id}`);
    questionIds.add(q.id);
    assert(q.options.length >= 2, `${q.id} needs at least two options`);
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
      }
    }
  }
  // TODO (PLAN.md): scoring tests once scoring exists.

  console.log('verify.cjs: all checks passed');
}

run().catch(err => { console.error(err); process.exit(1); });
