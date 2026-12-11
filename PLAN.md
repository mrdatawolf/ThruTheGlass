# Plan of work

What's done and what's left. Design decisions are in [SPEC.md](SPEC.md).

## Done: scaffolding (0.1.0)

- [x] Folder, `serve.py`, `start.sh`, `start.bat`, LICENSE, `.gitignore`, `.gitattributes`
- [x] GitHub Actions workflow running `verify.cjs`
- [x] `motivation.js` with the five pairs (names, limits, core questions)
- [x] `index.html` with the four sections and jump links; pair cards render
- [x] `style.css` with the Shadow Geometry palette
- [x] `verify.cjs` checking the model and question shape

## MVP preview (0.2.0)

Live at https://mrdatawolf.github.io/ThruTheGlass/ for early feedback,
with the four drafted questions (R1, FGJ1, J2, P1). Control and thrill
have no trees yet, so their gauges show little evidence.

- [x] Overview, pair cards with beliefs and soft/harsh examples
- [x] Quiz, results, characters, history, export/import, Copy summary
- [x] GitHub Pages on `main` (root)
- [ ] Entry questions for good and justice; trees for control and thrill
- [ ] Paragon tests for every side (only justice is testable so far)

## 1. Content (the most work, and the most judgment)

- [x] Overview text: the model, face and mirror, the limit idea, blends, drift
- [ ] Each of the 10 sides: what drives them, and what leads a character there
- [ ] Examples for each side from comics, tabletop RPGs and LitRPG tropes,
      with a soft and a harsh figure per side (see the Paragons in QUESTIONS.md)
- [ ] 2–3 story hooks per pair that test the motivation
- [ ] Signs a character is moving toward the face or the mirror
- [ ] Review all text against the tone rule (no "anti", "dark", "bad")

## 2. Quiz data and scoring (`motivation.js`)

- [ ] Draft questions in [QUESTIONS.md](QUESTIONS.md): ~4 routing questions,
      then a focus pool per pair that splits face from mirror (for example,
      a defeated enemy at their mercy; the dog, but it's theirs)
- [x] Agree a paragon per side (soft and harsh figures, drift examples;
      see Paragons in [QUESTIONS.md](QUESTIONS.md))
- [ ] Each paragon's answers, once that pair's questions are settled
- [ ] Blind test: take the quiz as the user's character (she hasn't been
      described yet, so the questions aren't steered toward her)
- [x] `scoreAnswers(answers)` returns tree scores (earned / available, tree
      points only), side points (earned only), presence and evidence per pair
      and side (SPEC.md#scoring)
- [x] Tests: an unpicked side hint doesn't lower that side's score; side
      points move presence, not lean
- [x] `walk(answers)`: the opener, then the five trees in order, with entry
      gating (replaces `nextQuestion`)
- [ ] Tests: every paragon leads its pair and lands on its own side
- [x] `summarize(scored)`: leading pair by presence, blend within 0.1
      (`BLEND_GAP`), the answers behind it
- [x] `compareResults(older, newer)`: movement between two results
- [x] `summaryText(character, result)` for Copy summary
- [ ] Tests: each pair can lead; each side can win its gauge; same answers
      give the same result; blend threshold behaves; comparison is right

## 3. Characters and storage (`app.js`)

- [x] Storage module: load and save with a schema version, survive missing or
      broken data without losing other characters
- [x] Create, rename, delete (with confirmation)
- [x] Character view: latest result, dated history, movement between results
- [x] Update: retake from blank and add a new result
- [x] Export all characters as JSON; import with validation and a choice to
      merge or replace

## 4. Quiz and results UI

- [x] Choose or create a character before starting
- [x] One question at a time with progress and a back button; works with
      keyboard and screen readers
- [x] Results: leading pair or blend, five gauges, why, Copy summary, save
- [x] Gauge styling with neutral labels and colours for face and mirror

## 5. Polish

- [x] Layout on phones
- [x] Empty states (no characters, no results yet)
- [ ] Print styles for a character's result (optional)

## 6. Release

- [ ] README usage section
- [ ] Bump to 1.0.0
- [ ] First commit, create the GitHub repo, turn on GitHub Pages (ask first:
      this makes it public)
- [ ] Optional: custom domain via `CNAME` plus a DNS record
- [ ] Later, maybe: a link from Shadow Geometry's footer (not for now)
