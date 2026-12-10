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
   character is moving toward one side or the other.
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

1. **Opener**: one broad question everyone answers (the dog), giving a
   first read across pairs. It decides nothing.
2. **Five trees**, one per pair, in a fixed order (good, justice, power,
   control, thrill) so retakes compare. Every player goes through all five.
   - An **entry question**. If the player earns a clear amount for that
     pair (5 or more), the tree goes deeper; if not, it ends and the next
     tree starts.
   - **Deeper questions** split the face from the mirror; at most 3–4
     questions per tree.
   - A question shared by two trees (such as FGJ1) is asked once.

A character with little pull toward a pair gets through its tree quickly,
and still leaves evidence on its gauge. One heavy in two trees shows as a
blend. Typical length: about 6 questions for a character who fits few pairs
well, 15–20 for one who goes deep in several.

Later, maybe: rotate tree order, since the first scenario can colour the
rest.

Deeper questions are **sharper, not heavier**: they separate face from
mirror more cleanly rather than giving more points. Heavier follow-ups
would make the quiz confirm its first guess.

### Scoring

- Each side's score is **earned / available**: points earned divided by
  the most that side could have earned from the questions actually asked.
  A pair asked about more doesn't win by being asked more.
- **Evidence** per pair: how much was available to it. Low evidence is
  shown, not hidden.
- A result stores the questions asked, so retakes on different paths still
  compare fairly.

### Paragons

Each of the 10 sides has a paragon: a named example character and the
answers it would give. `verify.cjs` checks that every paragon leads its own
pair and lands on its own side of the gauge. This proves every side is
reachable and catches drift when questions change.

### Results

- The leading pair, plus a second pair when its score is close (a blend
  such as "Control / Thrill").
- A **gauge for every pair** showing where the character sits between face
  and mirror: `lean = mirror / (face + mirror)`, from normalized scores.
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
