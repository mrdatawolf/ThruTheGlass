# Thru the Looking Glass

Read [SPEC.md](SPEC.md) for the design and [PLAN.md](PLAN.md) for what's
left; tick items off in PLAN.md as they're done.

- Static site, no build or dependencies. Keep it that way.
- `motivation.js` stays pure (no DOM, no imports) so `verify.cjs` can load it.
- Run `node --experimental-vm-modules verify.cjs` after changes; add checks
  for new logic there.
- Tone rule: mirrors are never framed as bad or "anti". They are where a
  drive leads through a character's choices and experiences. See SPEC.md.
- Updating a character retakes the quiz from blank on purpose. Don't
  prefill earlier answers.
- Sister project: `../ShadowGeometry` (same conventions; no link between
  them for now).
