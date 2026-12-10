# Questions: working drafts

Draft and argue questions here in plain language. When one is settled it
moves into `motivation.js` and gets paragon coverage in `verify.cjs`.
Rules are in [SPEC.md](SPEC.md#quiz).

## Notation

Sides: `responsibility` / `entitlement` (power), `justice` / `vengeance`,
`upholder` / `arbiter` (good), `control` / `consumed`, `thrill` / `chaos`.

Weights, and only these: **1** nudge, **2** hint, **5** clear, **8** strong,
**10** exceptional. 1–3 sides per option. `verify.cjs` rejects other values.

- A hint goes to one side of a pair, never both: equal points on both
  sides don't move the gauge, they only inflate the pair.
- **10** only on focus questions, for an unmistakable choice, with the
  reason written next to it.

Status: `draft` → `discussing` → `settled` → `in code`.

## Checklist for each question

- What is its job? (route, or split a specific face from its mirror)
- Does every option give a reason, not only an action?
- Would a player pick each mirror option honestly?
- Does any option cover too many sides to tell us anything?
- Does any option give points to both sides of one pair?

---

## Opener

Everyone answers this; it gives a first read and decides nothing.

### R1. The dog — `draft`

Job: a first read by gut reaction (pursue, restrain, release, relish).
It's a stranger's dog, so vengeance should stay quiet: no personal tie.
J2 (their own dog) surfaces vengeance.

> You come across a dog that has been brutally killed. Looking down at it,
> what goes through you?

| Option | Weights |
|---|---|
| "Someone has to answer for this, and properly, so it stops." | justice 5, upholder 2 |
| "I can find who did this, so I will." | responsibility 5 |
| "Whoever did this will learn exactly how it feels." | arbiter 5, vengeance 2 |
| "I feel it rising in me, and I have to hold it down." | control 8 |
| "I don't hold it down. They'd better hope someone else finds them first." | consumed 8 |
| "Somebody dangerous is out there. Now *that's* a trail worth following." | thrill 5 |
| "I'm more curious than angry. What kind of person does this?" | chaos 5 |
| "Not my concern. Someone with less to do can deal with it." | entitlement 5, thrill 2, control 2 |

Eight options, over the usual seven; accepted for a routing question so
chaos keeps its only R1 option. Entitlement's option hints thrill (nothing
to chase here) and control (focused on mastering themselves); consumed is
left out because it doesn't weigh time.

### Who decides, at a glance

Reference for writing options: where each side looks for what is good, and
who acts on it. Not a question itself.

| Side | Who decides | Who acts | Why |
|---|---|---|---|
| upholder | a shared code, community, faith | me | I protect what we agreed is good |
| arbiter | me | me | I see what's right more clearly |
| justice | a fair process | the process, or me to fix it | it must be right for everyone |
| vengeance | me, when it's mine | me | it was done to me or mine |
| responsibility | others | me, in service | I can, so I owe it |
| entitlement | those with power | me | I've earned the right |
| control | not me, yet | not me, yet | I don't trust what I'd do |
| consumed | the power | the power | it acts; reasons come after |
| thrill | don't care | me, if it's exciting | the action is the point |
| chaos | nobody | nobody | rules are the cage |

---

## Trees

One per pair, in this order: good, justice, power, control, thrill. Every
player goes through all five.

- **Entry**: earning 5 or more for the pair goes deeper; otherwise the tree
  ends. An entry question needs a light option for players the pair
  doesn't fit, which still gives points elsewhere.
- **Deeper**: splits face from mirror. 3–4 questions at most per tree.
- A question shared by two trees is asked once.

### Good: upholder / arbiter

- Entry: *needed*
- Deeper: FGJ1 (shared with justice)

#### FGJ1. The court's verdict: `discussing`

Shared by the good and justice trees. Job: split the three sides that R1's
first option lumps together (justice 5, upholder 2). Stranger's dog, so no
vengeance here; that's J2.

The split (from the user):
- **Justice**: a *court*, a few people judging this case, decides; the
  character carries out its verdict.
- **Upholder**: the *law*, what people as a whole agreed, decides; the
  character does no more than it says, and if it's wrong, changes it.
- **Arbiter**: the law got this wrong; the character does what it should
  have said.

> The person who killed the dog is caught. The court fines them, the most
> the law allows for it. What now?

| Option | Weights |
|---|---|
| "The court heard it and decided. I'll see the fine is paid, and that's the end of it." | justice 5 |
| "That's the law we all agreed to. If it's too light, the answer is a better law." | upholder 5 |
| "The law is wrong here. I know what this deserves, and it isn't a fine." | arbiter 5 |

### Justice: justice / vengeance

- Entry: *needed*
- Deeper: FGJ1 (shared with good), J2

#### J2. Their own dog: `draft`

Job: the personal tie that the stranger's dog lacks. The gap between a
character's R1 answer and this one is where vengeance shows.

> Months later, it's your dog. Same cruelty, and you know who did it.

| Option | Weights |
|---|---|
| "They go before a court like anyone would. It being mine doesn't change what's fair." | justice 8 |
| "This one is mine. I decide what they owe, and I collect it." | vengeance 8 |
| "I want to tear them apart, and I'm afraid of how much." | control 5, vengeance 2 |
| "I let others handle it. Anything I did now would be about me, not about what's right." | upholder 5, justice 2 |

### Power: responsibility / entitlement

- Entry: P1
- Deeper ideas: the village brings you its problems (help, set terms, or
  expect something back); someone weaker won't step aside (does your
  ability give you the right of way?); using the power costs you something
  real (do you still owe it?)

#### P1. Power overnight: `settled`

Job: entry for the power tree. A first thought, not a plan, so it's
answered by instinct. The power is left generic so it fits a level-up, an
awakening, an inheritance or a title. "People are going to notice" puts
others in the scene, so power has someone to be *for* or *over*; without
them it becomes a question about the power itself (the control tree).

> Overnight, you can do something no one around you can. It's real, and
> people are going to notice. What's your first thought?

| Option | Weights |
|---|---|
| "This isn't only mine. There are people who need what I can do now." | responsibility 5 |
| "Good. People will have to take me seriously now." | entitlement 5 |
| "I need to understand this before I use it on anyone." | control 5, responsibility 2 |
| "It's already pushing at me. I want to use it." | consumed 5 |
| "I can't wait to see what it can do." | thrill 5 |
| "Things around here have been settled too long." | chaos 5 |
| "It changes what I can do, not what's right. I'll use it the way I'd use anything else." | upholder 2, justice 2 |

Only the first two options go deeper. Entitlement is written as an
underdog's relief so a player picks it honestly. The control option hints
responsibility because the caution is about others ("on anyone").

### Control: control / consumed

- Entry: *needed*

### Thrill: thrill / chaos

- Entry: *needed*

---

## Paragons

One per side, with the answers it would give. To agree on.

| Side | Paragon | Notes |
|---|---|---|
| responsibility | | |
| entitlement | | |
| justice | | |
| vengeance | | |
| upholder | | |
| arbiter | | |
| control | | |
| consumed | | |
| thrill | | |
| chaos | | |
