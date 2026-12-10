// The motivation model: five pairs, each a face and its mirror.
// Pure data and pure functions only (no DOM), so verify.cjs can test it.
//
// A mirror is not a corrupted or "anti" version of its face. It is where the
// same drive can lead, shaped by a character's choices and experiences.
// Write every description from that neutral stance.

export const MODEL_VERSION = 1;

/** @typedef {'face'|'mirror'} Side */

export const pairs = [
  {
    id: 'power',
    limit: 'What power is for',
    face: {
      id: 'responsibility',
      name: 'Responsibility of power',
      question: 'What do I owe because of what I can do?',
    },
    mirror: {
      id: 'entitlement',
      name: 'Entitlement of power',
      question: 'What am I owed because of what I can do?',
    },
  },
  {
    id: 'justice',
    limit: 'How much retribution is enough',
    face: {
      id: 'justice',
      name: 'Seeker of justice',
      question: 'What would make this right for everyone?',
    },
    mirror: {
      id: 'vengeance',
      name: 'Vengeance seeker',
      question: 'What would make this right for me?',
    },
  },
  {
    id: 'good',
    limit: 'Who decides what is good',
    face: {
      id: 'upholder',
      name: 'Upholder of good',
      question: 'How do I protect what is good?',
    },
    mirror: {
      id: 'arbiter',
      name: 'Arbiter of good',
      question: 'Who but me can say what is good?',
    },
  },
  {
    id: 'control',
    limit: 'The power itself',
    face: {
      id: 'control',
      name: 'Learning to control power',
      question: 'Can I master what is inside me?',
    },
    mirror: {
      id: 'consumed',
      name: 'Consumed by power',
      question: 'Why hold back what is inside me?',
    },
  },
  {
    id: 'thrill',
    limit: 'Nothing, which makes it the most fragile',
    face: {
      id: 'thrill',
      name: 'Thrill seeker',
      question: 'What is the most alive I can feel, doing good?',
    },
    mirror: {
      id: 'chaos',
      name: 'Chaos seeker',
      question: 'What is the most alive I can feel, whatever the cost?',
    },
  },
];

// Quiz questions. Each option lists effects: points toward one side of one pair.
// Shape: { id, prompt, options: [{ id, text, effects: [{ pair, side, points }] }] }
// TODO (see PLAN.md): write 10–12 situational questions.
export const questions = [];

export function findPair(id) {
  return pairs.find(p => p.id === id);
}
