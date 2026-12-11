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
- **Tree points and side points** (SPEC.md#scoring): on a tree question,
  only that tree's pair (both pairs if shared) gets 5 or more. Every other
  pair gets a side point, 1 or 2, which adds to presence but never to
  available, so a hint nobody picks costs nothing. The opener belongs to no
  tree: all its points are tree points.
- **10** only on focus questions, for an unmistakable choice, with the
  reason written next to it.

Status: `draft` → `discussing` → `settled` → `in code`.

## Checklist for each question

- What is its job? (route, or split a specific face from its mirror)
- Does every option give a reason, not only an action?
- Would a player pick each mirror option honestly?
- Does any option cover too many sides to tell us anything?
- Does any option give points to both sides of one pair?
- On a tree question, does any pair outside the tree get more than 2?
- Does each scored option express a belief from the
  [answer key](#answer-key-what-each-side-believes) for the side it scores?
  If it fits none, either the option or the key needs work.

## Answer key: what each side believes

These are the beliefs an option has to express before it earns a side's
points. They are our own wording, drawn from the ideas behind published
psychology scales (listed below each pair). The scales' items never appear
on the page, and their wording isn't copied here.

The scales were validated on people describing themselves, not on players
answering as a character in a scene. Using them grounds *what* we measure;
it doesn't make the scores psychometrically valid, and the page shouldn't
claim it does.

Each belief is written so that a player would sign it honestly, mirrors
included (see the tone rule in SPEC.md).

### Power: responsibility / entitlement

- **responsibility**: "Being able to act is a reason to act for others." /
  "If I could have helped and didn't, that's on me."
- **entitlement**: "I've earned more than most, and it's fair that I
  get it." / "What I can do, I should have the room to do."

Sources: Psychological Entitlement Scale (Campbell et al., 2004);
Sense of Power Scale (Anderson, John & Keltner, 2012).

### Justice: justice / vengeance

- **justice**: "A wrong should be answered fairly and in proportion, so it
  stops." / "It matters most that it doesn't happen to anyone else."
- **vengeance**: "A wrong done to me or mine leaves a debt, and it's mine
  to collect." / "Letting it go would mean it didn't matter."

Sources: Justice Sensitivity Inventory (Schmitt et al., 2005): its
observer view leans justice and its victim view leans vengeance.
Vengeance Scale (Stuckless & Goranson, 1992).

### Good: upholder / arbiter

- **upholder**: "What's good is shared: law, custom, the judgment of
  others. I serve it even when I'd choose differently." / "If others
  disagree, I might be the one who's wrong."
- **arbiter**: "I can see what's right, and I don't need anyone to agree."
  / "When the rules and what's right part ways, I go with what's right."

Sources: Moral Foundations Questionnaire (MFQ-2, Atari et al., 2023);
moral conviction research (Skitka): a conviction felt as objective and
independent of authority is the arbiter's stance.

### Control: control / consumed

- **control**: "My power and my feelings are mine to master, and I work at
  it." / "When I'm angry, I stop before I act."
- **consumed**: "When I feel it, I act on it; holding back would be the
  lie." / "The power is part of me, not something to keep on a leash."

Sources: Brief Self-Control Scale (Tangney, Baumeister & Boone, 2004);
UPPS-P impulsivity scale, especially *negative urgency* (acting rashly
when upset).

### Thrill: thrill / chaos

- **thrill**: "I want the rush of the new and the dangerous, and to come
  back from it." / "Risk is what it costs to feel alive."
- **chaos**: "Rules and plans are what make things dull; I want to see
  what happens when they break." / "A limit is only fun until I've found
  it."

Sources: Brief Sensation Seeking Scale (Hoyle et al., 2002): its
*disinhibition* part leans chaos, while *thrill and adventure seeking*
leans thrill.

Check citations against the papers before quoting any of them on the page.
If we ever want wording to borrow directly, the International Personality
Item Pool (IPIP) is public domain. MFQ and the Portrait Values
Questionnaire are generally free for non-commercial use; others aren't
clear.

## Question patterns

Ways to build focus questions that split a face from its mirror.

### Escalation: where does the character stop?

From Vampire's Hierarchy of Sins, which ranks wrongs by severity. Take one
situation and make the options rungs of a ladder ("I'd go as far as…").
The rung where the character stops is the split. This puts the limit,
which the whole model rests on, directly into the question.

Rungs are sharper, not heavier (SPEC.md): higher rungs don't earn bigger
points; they point at the mirror instead of the face.

### Afterwards: how does the character feel about it?

From Vampire's Conscience roll, which asks whether a character regrets a
deed. Two characters can do the same thing and feel differently about it
afterwards, so ask about the feeling, not the act: "You've done it. That
night, what's on your mind?" This is especially good for justice and
vengeance, and for control and consumed.

The mirror option is an honest "I'd do it again", never remorseless in a
way that sounds villainous.

### Portraits: which voice does the character agree with?

From the format of the Portrait Values Questionnaire (Schwartz), which
describes another person and asks "how much like you is this?" Here,
several companions each say what they believe, and the player picks the
one their character agrees with most. It's neutral and quiet, because the
player judges someone else's view rather than declaring their own, and
each companion can voice one belief from the answer key.

## Ideas to adapt

Ideas from elsewhere, to be rewritten as scenes in our own words.

From [mib43r/dnd_character_motivation](https://github.com/mib43r/dnd_character_motivation)
(no license, so ideas only, no text). Its questions ask about the
character in the abstract; ours need a scene.

- **"What line would your character rarely cross?"** This is the limit
  idea itself. Each face names the limit it accepts, and each mirror gives
  a reason why that limit doesn't apply to it. It's a candidate for the
  escalation pattern.
- **"What is your character most vulnerable to?"** This is about
  temptation, which is how a character moves toward a mirror: power →
  consumed, recognition → entitlement, adventure itself → chaos.
- **"What kind of leadership does your character respect?"** ("none, I
  trust myself") This can split upholder from arbiter: whose idea of good
  does the character defer to?
- **"What makes danger worth facing?"** (revenge; it beats sitting still)
  This touches justice/vengeance and thrill at once, so it may work as a
  routing question.
- **"Why does your character stay with a group?"** ("a means to an end")
  This is a gentle way into entitlement.

---

## Opener

Everyone answers this; it gives a first read and decides nothing. All its
points are tree points. Be ready to add a few more opener questions if the
trees show they need a better first read.

### R1. The dog — `settled`

Job: a first read by gut reaction (pursue, restrain, release, relish).
It's a stranger's dog, so vengeance should stay quiet: no personal tie.
J2 (their own dog) surfaces vengeance.

> You come across a dog that has been brutally killed. Looking down at it,
> what goes through your mind?

| Option | Weights |
|---|---|
| "Someone has to answer for this, and properly, so it stops." | justice 5, upholder 2 |
| "I can find who did this, so I will." | responsibility 5 |
| "I'll find who did this and stop them myself." | arbiter 5 |
| "I feel anger rising in me, and I have to hold it down." | control 5 |
| "I don't hold anger down. They'd better hope someone else finds them first." | consumed 5 |
| "Somebody dangerous is out there. Now *that's* a trail worth following." | thrill 5 |
| "I could move a few things around here. Let's see what everyone makes of it then." | chaos 5 |
| "This isn't worth my time." | entitlement 5, thrill 2 |

Entitlement's option hints thrill (nothing
to chase here); later questions tease out the drive behind it.

Decisions (walkthrough):
- Prompt asks what goes through your mind, not what you decide: several
  options are feelings.
- Arbiter's line is "stop them myself": "myself" is what separates it from
  responsibility's option. Later questions show what limits they keep.
- The old option "Whoever did this will learn exactly how it feels." read
  as vengeance (Inigo would pick it), not arbiter. Vengeance stays quiet
  here; the line is saved as a candidate for J2.
- Chaos meddles rather than watches, and with the scene, not the body, so a
  player picks it honestly.
- Control and consumed at 5 like the rest: an opener decides nothing.
- Option 1 is picked by Dredd and Atticus alike (justice 5, upholder 2):
  fine on an opener; FGJ1 splits them.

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
- **Deeper**: splits face from mirror. As many questions as it takes to
  place the character; no fixed count (SPEC.md).
- A question shared by two trees is asked once.

### Good: upholder / arbiter

- Entry: *needed*
- Deeper: FGJ1 (shared with justice; `trees: [good, justice]`)
- Deeper, needed: a scene where an authority stops the character from doing
  good (the Accords). Cap's arbiter side only shows there: he won't kidnap
  or kill to fix a light sentence, so a punishment scene never reaches him.

#### FGJ1. The court's verdict: `discussing`

Shared by the good and justice trees. Job: split upholder from arbiter.
Justice doesn't need splitting from upholder: gauges compare sides within a
pair, and they're different pairs. So one option carries both, and J2
splits justice from vengeance. Stranger's dog, so no vengeance here.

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
| "That's the law we all agreed to. If it's too light, the answer is a better law." | upholder 5, justice 5 |
| "The law got this one wrong. I'll do what it should have said." | arbiter 5 |

The arbiter option is about who judges, not how hard to punish, so a
vengeance-driven character isn't drawn to it and it reads either way (too
light or too harsh).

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
| "I want to tear them apart, and I'm afraid of how much." | vengeance 2, control 2 |
| "I let others handle it. Anything I did now would be about me, not about what's right." | justice 2, upholder 2 |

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
| "I need to understand this before I use it on anyone." | responsibility 2, control 2 |
| "It's already pushing at me. I want to use it." | consumed 2 |
| "I can't wait to see what it can do." | thrill 2 |
| "Things around here have been settled too long." | chaos 2 |
| "It changes what I can do, not what's right. I'll use it the way I'd use anything else." | upholder 2, justice 2 |

Only the first two options go deeper. Reweighted for tree and side
points: the other pairs' options dropped from 5 to side points (2). Entitlement is written as an
underdog's relief so a player picks it honestly. The control option hints
responsibility because the caution is about others ("on anyone").

### Control: control / consumed

- Entry: *needed*

### Thrill: thrill / chaos

- Entry: *needed*

---

## Paragons

One per side, with the answers it would give. All ten are agreed; the
answers come once each pair's questions are settled. Pick the most
widely known figure from comics, film or TV. A **raw form** shows the same
side at its hardest, so players don't read the face as "kind" and the
mirror as "harsh". Skip figures framed as an evil version of a face (such
as *Injustice* Superman): they're too on the nose for the tone rule. A side
may list a second figure so players of different ages recognise one; the
paragon's answers in `verify.cjs` are the same for both.

Judge with the pair's limit, not with how harsh the acts are. Dredd acts
harshly and is still an upholder, because the Law decides, not him. Each side
gets a soft paragon and a raw form so this is easy to see.

| Side | Paragon | Notes |
|---|---|---|
| responsibility | Spider-Man (`settled`) | "With great power comes great responsibility." Lets the burglar go, loses Uncle Ben: "if I could have helped and didn't, that's on me." Handing criminals to the police is his method, not his drive: a blend, responsibility first and justice second. Raw form: Wolverine, *X-Men* films (`settled`), who does the killing and dirty work so the kids don't have to. |
| entitlement | Tony Stark, *Iron Man 2* (`settled`) | Refuses the Senate the suit: "You can't have it… I've successfully privatized world peace." I built it, so it's mine. Drift: his arc moves to responsibility, ending in the *Endgame* sacrifice. Raw form: Doctor Doom (`settled`), who is fit to rule and has earned it; Latveria under him has no crime and no hunger. Also: Thor (2011) and Vegeta (*Dragon Ball*), entitled princes who drift. Not Homelander: an evil Superman, too on the nose. |
| justice | Atticus Finch, *To Kill a Mockingbird*; Judy Hopps, *Zootopia* (`settled`) | Both answer a wrong through the process, not force. Atticus defends an innocent man in court when the town wants punishment. Judy solves the missing mammals case with evidence and an arrest, and has to face her own bias, so a face isn't a flawless character. Judy is here for younger players. Raw form: Batman (`settled`), who hands out a lot of pain to thugs and bosses alike but stops short of grievous harm and hands them to the police. Drift: *The Batman* (2022) starts at "I'm vengeance" and comes back to justice. Drift the other way: Harvey Dent (*The Dark Knight*), the white-knight DA who becomes Two-Face after Rachel's death, ruling by coin flip. Keep him for drift text, not as a paragon: his ending would dominate. |
| vengeance | Inigo Montoya, *The Princess Bride* (`settled`) | "You killed my father. Prepare to die." Sympathetic, and shows where the drive leads: "I've been in the revenge business so long, now that it's over, I don't know what to do with the rest of my life." Raw form: The Punisher (`settled`), with no limit left and a war that never ends. Drift: Rorschach (*Watchmen*), where abuse and then a murdered child turn seeking justice into punishing. Not Cable: the well-known *Deadpool 2* version mixes vengeance with prevention. |
| upholder | Superman, Silver Age / Christopher Reeve (`settled`) | Works within the law and defers to the authorities even when he could override them. Not the Golden Age version: in 1938–40 he punished on his own authority, which is closer to arbiter. Raw form: Judge Dredd (`settled`), who carries the Law rather than writing it and enforces rules he dislikes. Harsh acts don't make a character an arbiter: what matters is who decides what's good. |
| arbiter | Captain America, *Civil War* (`settled`) | Refuses the Accords: "the safest hands are still our own." In the comic (*Amazing Spider-Man* #537): "No, *you* move." A sympathetic mirror. Raw form: Ozymandias (*Watchmen*), who decides the world's good alone. |
| control | Elsa, *Frozen* (`settled`) | Moves from "conceal, don't feel" to mastery. Holding power down by suppressing it is still control, only brittle. Also, for comic readers: Jean Grey. Raw form: Bruce Banner (`settled`): "That's my secret, Cap. I'm always angry." Control as an iron grip held every second; *Endgame*'s Smart Hulk shows where it can end up. |
| consumed | Wanda Maximoff, *WandaVision* → *Doctor Strange in the Multiverse of Madness* (`settled`) | Grief and the Darkhold carry her there; a mother who wants her children back. Raw form: Dark Phoenix (`settled`). Drift: Jean Grey, control giving way to consumed and back, within one character (not the Goblin Queen: a double, too on the nose, and little known). Drift: Anakin Skywalker, whose fear of loss makes him seek power to stop death, until the power takes him. "Dark Phoenix" is a proper name; our own UI text still avoids "dark". |
| thrill | Johnny Storm, Fantastic Four (`settled`) | "Flame on!" The hotshot who races and shows off for the rush, and comes home for dinner. Also: Han Solo, "Never tell me the odds." Raw form: Kraven the Hunter (`settled`), who lives for the hunt and will kill for it, but by a code: a fair fight with worthy prey. The code is what keeps him on thrill. Also: the Predator (*Predator*, *Predator 2*), which hunts only armed, worthy prey and spares the unarmed. Drift: *Fight Club*, where the fights start as a rush that makes them feel alive and grow into Project Mayhem. |
| chaos | Harley Quinn, animated series and *Birds of Prey* (`settled`) | Chaotic, funny and sympathetic. Also: Deadpool, for whom even the fourth wall isn't a limit. Raw form: the Joker, *The Dark Knight* (`settled`): "I'm an agent of chaos." His attachment to Batman fits rather than disqualifies: Batman is the one limit he can't find the end of. |

Still to place: Peacemaker (*The Suicide Squad*, *Peacemaker*): peace at any
price, on someone else's orders. Probably the good pair (raw upholder leaning
arbiter), and the series moves him. Not justice: he isn't paying anyone back.
