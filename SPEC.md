# Thru the Looking Glass — Spec

A static page that helps tabletop RPG and LitRPG players understand what
drives their characters. Players look at five motivations, each with a
mirror, then answer situational questions as their character to see where
the character fits. They can save several characters and retake the test
as a character changes.

The name refers to the mirror in the model, to a journey of self-discovery,
and to stepping into a fictional world.

## The model

Five motivations. Each has a **face** and a **mirror**. The face accepts a
limit; the mirror is where the same drive leads when that limit falls away.

| Pair id | Face | Mirror | The limit the face accepts |
|---|---|---|---|
| `power` | Responsibility of power | Entitlement of power | What power is for |
| `justice` | Seeker of justice | Vengeance seeker | How much retribution is enough |
| `good` | Upholder of good | Arbiter of good | Who decides what is good |
| `control` | Learning to control power | Consumed by power | The power itself |
| `thrill` | Thrill seeker | Chaos seeker | Nothing, which makes it the most fragile |

The original five come from a discussion of comic and LitRPG heroes; the
vengeance and arbiter mirrors came from the same source. Entitlement,
consumed and chaos were added to complete the set.

**Precedent.** Pendragon (Chaosium) rates characters on paired traits that
always total 20, so one side rises only as its opposite falls, and the
traits change through play. Our gauge reads the same way (a lean between
face and mirror), though we also show how present each pair is, and
retakes do what Pendragon's changes in play do: they track drift.
Pendragon's pairs are virtue against vice; ours are a face and the mirror
its drive can lead to, and neither side is a vice.

### Tone: mirrors are not villains

A mirror is **not** an "anti" or corrupted version of its face, and the page
never calls one bad. A character arrives at a mirror through choices and
experiences. Every description, example and result is written from that
stance: explain what leads a character there, not whether it is wrong.

Vocabulary: **face** and **mirror** for the two sides, **pair** or
**motivation** for the five. Avoid "hero", "anti", "dark", "corrupted",
"good side" and "bad side" in UI text.

## Page layout

One scrolling page (`index.html`) with jump links:

1. **Overview**: the model in brief, faces and mirrors, the limit idea,
   that most characters blend two motivations, and that drift is part of a
   character's story.
2. **The five motivations**: a card per pair. Each card has the core
   question for each side, what drives each, examples (comics, tabletop
   RPGs, LitRPG tropes), story hooks that test the motivation, and signs a
   character is moving toward one side or the other. Each side's examples
   include a soft and a harsh figure (Superman and Judge Dredd are both
   upholders), so players place a character by the pair's limit, not by
   how harsh their actions are.
3. **Characters**: the saved characters and their histories.
4. **Look into the glass**: the quiz and its results.

Each section has an anchor so it can be linked directly (`#quiz`).

## Quiz

Situational questions, answered as the character would act now. Drafts and
reasoning live in [QUESTIONS.md](QUESTIONS.md) before they move into code.

### Weights

- Each option gives points to **1–3 sides**
  (`effects: [{ pair, side, points }]`), using only these values:
  **1** nudge, **2** hint, **5** clear, **8** strong, **10** exceptional.
  Unlisted sides get nothing.
- **Tree points and side points.** A question in a tree (`trees: [...]`)
  gives its own pair, or both pairs if shared, **tree points**: 5 or more
  for a clear choice. Any other pair gets **side points** only: **1 or 2**.
  `verify.cjs` enforces this. The opener belongs to no tree, so all its
  points are tree points. See [Scoring](#scoring) for how each counts.
- **10** is for an unmistakable choice on a focus question, never on a
  routing question, and needs a written reason in QUESTIONS.md.
- A hint goes to **one side of a pair, never both**. Equal points on both
  sides don't move the gauge; they only make the pair look more present.
- Positive points only. Within a pair, pointing at the other side does the
  work a negative would. Revisit only if a paragon test needs it.
- Every option carries a **reason**, not only an action: several mirrors
  answer "it's mine to decide", and only the reason tells them apart.
- Options are written so a player would pick the mirror honestly. A mirror
  option that sounds villainous gets skipped and skews the result.

### Flow: one tree per pair, every tree visited

1. **Opener**: broad questions everyone answers, starting with the dog,
   giving a first read across pairs. It decides nothing. It may grow to a
   few questions if the trees turn out to need a better first read.
2. **Five trees**, one per pair, in a fixed order (good, justice, power,
   control, thrill) so retakes compare. Every player goes through all five.
   - An **entry question**. If the player earns a clear amount for that
     pair (5 or more), the tree goes deeper; if not, it ends and the next
     tree starts.
   - **Deeper questions** split the face from the mirror. No fixed count
     of questions per tree or options per question: a tree asks what it
     takes to place the character, whether that's 2 questions or 8.
   - A question shared by two trees (such as FGJ1) is asked once.

A character with little pull toward a pair gets through its tree quickly,
and still leaves evidence on its gauge. One heavy in two trees shows as a
blend. Rough guide, not a limit: about 6 questions for a character who fits
few pairs well, 15–20 for one who goes deep in several.

Later, maybe: rotate tree order, since the first scenario can colour the
rest.

Deeper questions are **sharper, not heavier**: they separate face from
mirror more cleanly rather than giving more points. Heavier follow-ups
would make the quiz confirm its first guess.

### Scoring

Two kinds of points, counted differently:

- **Tree points**: each side's tree score is **earned / available**:
  tree points earned divided by the most that side could have earned from
  the questions actually asked. A pair asked about more doesn't win by
  being asked more. The **lean** on a pair's gauge comes from tree scores
  only.
- **Side points** (1 or 2) are **earned only, never added to available**,
  so a hint a player doesn't pick costs that side nothing. Without this, a
  question's side hints would lower the scores of everyone who didn't
  choose them. Side points add to **presence** only, not to lean.
- **Presence** per pair: how strongly the pair shows in the character:
  `(tree points earned + side points) / max(tree points available, 10)`,
  capped at 1. The floor of 10 (`LOW_EVIDENCE`) keeps a single opener
  answer from making a pair lead with full confidence. The leading pair and
  blends come from presence; a second pair within 0.1 (`BLEND_GAP`) is
  shown as a blend. Revisit both numbers with the paragon tests.
- **Evidence** per pair: how many tree points were available to it. Low
  evidence is shown, not hidden: a pair whose tree ended at its entry
  question reads as "little evidence", not as a lean built from hints.
- Later, maybe: let side points nudge the lean slightly, if a subtle nod
  toward a face or mirror proves worth keeping.
- A result stores the questions asked, so retakes on different paths still
  compare fairly.

### Paragons

Each of the 10 sides has a paragon: a named example character and the
answers it would give. `verify.cjs` checks that every paragon leads its own
pair and lands on its own side of the gauge. This proves every side is
reachable and catches drift when questions change.

### Results

- The leading pair, plus a second pair when its presence is close (a blend
  such as "Control / Thrill").
- A **gauge for every pair** showing where the character sits between face
  and mirror: `lean = mirror / (face + mirror)`, from tree scores.
  Shown for all five pairs with neutral labels; pairs with little evidence
  are drawn lighter and say so.
  - **Why**: the answers that contributed most.
  - **Copy summary** as plain text for a character sheet.

## Characters and history

- Several characters, saved in `localStorage`. Each can be created, renamed
  and deleted (with confirmation).
- Each character keeps a **dated history** of results. Retaking never
  overwrites an earlier result.
- **Update** retakes the quiz **from blank**. Previous answers are
  deliberately not filled in: the player answers as the character is now,
  and the difference from earlier results may reveal the character's arc.
- The character view shows how the character has moved between results,
  for example "moved from Control toward Thrill since March".
- **Export / import** as JSON, because `localStorage` is per browser.

### Stored data

```json
{
  "version": 1,
  "characters": [{
    "id": "uuid", "name": "Kael", "createdAt": "ISO",
    "results": [{
      "id": "uuid", "takenAt": "ISO", "modelVersion": 1,
      "answers": { "questionId": "optionId" },
      "totals": { "power": { "face": 4, "mirror": 1 } }
    }]
  }]
}
```

Results store both the answers and the computed totals, with the
`modelVersion` they were scored under, so later changes to questions or
weights never silently rewrite a character's history.

## Tech stack

Same approach as the sister project, Shadow Geometry: plain HTML, CSS and
ES modules, no build step and no dependencies. `serve.py` serves locally;
`verify.cjs` runs browser-free checks with Node, locally and in GitHub
Actions. Unlike Shadow Geometry, it needs no CDN or internet access.

- `motivation.js`: model data, questions and scoring. Pure, no DOM.
- `app.js`: rendering, storage and quiz flow.
