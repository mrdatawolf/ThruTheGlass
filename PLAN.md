# Plan of work

What's done and what's left. Design decisions are in [SPEC.md](SPEC.md).

## Done: scaffolding (0.1.0)

- [x] Folder, `serve.py`, `start.sh`, `start.bat`, LICENSE, `.gitignore`, `.gitattributes`
- [x] GitHub Actions workflow running `verify.cjs`
- [x] `motivation.js` with the five pairs (names, limits, core questions)
- [x] `index.html` with the four sections and jump links; pair cards render
- [x] `style.css` with the Shadow Geometry palette
- [x] `verify.cjs` checking the model and question shape

## 1. Content (the most work, and the most judgment)

- [ ] Overview text: the model, face and mirror, the limit idea, blends, drift
- [ ] Each of the 10 sides: what drives them, and what leads a character there
- [ ] Examples for each side from comics, tabletop RPGs and LitRPG tropes
- [ ] 2–3 story hooks per pair that test the motivation
- [ ] Signs a character is moving toward the face or the mirror
- [ ] Review all text against the tone rule (no "anti", "dark", "bad")

## 2. Quiz data and scoring (`motivation.js`)

- [ ] Draft questions in [QUESTIONS.md](QUESTIONS.md): ~4 routing questions,
      then a focus pool per pair that splits face from mirror (for example,
      a defeated enemy at their mercy; the dog, but it's theirs)
- [ ] Agree a paragon per side, with the answers it would give
- [ ] Blind test: take the quiz as the user's character (she hasn't been
      described yet, so the questions aren't steered toward her)
- [ ] `scoreAnswers(answers)` returns normalized scores (earned / available)
      and evidence per pair and side
- [ ] `nextQuestion(answers)`: routing first, then focus pools of the
      current top 2–3 pairs
- [ ] Tests: every paragon leads its pair and lands on its own side
- [ ] `summarize(totals)`: leading pair, blend when close (pick the threshold),
      lean per pair, top contributing answers
- [ ] `compareResults(older, newer)`: movement between two results
- [ ] `summaryText(character, result)` for Copy summary
- [ ] Tests: each pair can lead; each side can win its gauge; same answers
      give the same result; blend threshold behaves; comparison is right

## 3. Characters and storage (`app.js`)

- [ ] Storage module: load and save with a schema version, survive missing or
      broken data without losing other characters
- [ ] Create, rename, delete (with confirmation)
- [ ] Character view: latest result, dated history, movement between results
- [ ] Update: retake from blank and add a new result
- [ ] Export all characters as JSON; import with validation and a choice to
      merge or replace

## 4. Quiz and results UI

- [ ] Choose or create a character before starting
- [ ] One question at a time with progress and a back button; works with
      keyboard and screen readers
- [ ] Results: leading pair or blend, five gauges, why, Copy summary, save
- [ ] Gauge styling with neutral labels and colours for face and mirror

## 5. Polish

- [ ] Layout on phones
- [ ] Empty states (no characters, no results yet)
- [ ] Print styles for a character's result (optional)

## 6. Release

- [ ] README usage section
- [ ] Bump to 1.0.0
- [ ] First commit, create the GitHub repo, turn on GitHub Pages (ask first:
      this makes it public)
- [ ] Optional: custom domain via `CNAME` plus a DNS record
- [ ] Later, maybe: a link from Shadow Geometry's footer (not for now)
