// Page wiring: rendering, character storage, quiz flow.
// Model data and scoring live in motivation.js; keep this file DOM-only.
import {
  pairs, findPair, findQuestion, walk, scoreAnswers, summarize, compareResults,
  summaryText, MODEL_VERSION,
} from './motivation.js';

// ---------- small DOM helper (text only, never innerHTML with data) ----------

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'style') node.setAttribute('style', value);
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

let appVersion = '';
fetch('VERSION.txt', { cache: 'no-cache' })
  .then(r => (r.ok ? r.text() : Promise.reject()))
  .then(v => { appVersion = v.trim(); })
  .catch(() => {});

// Local date (YYYY-MM-DD), not UTC: a result taken in the evening keeps today's date.
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const pct = x => `${Math.round(x * 100)}%`;

// ---------- storage ----------

const STORE_KEY = 'ttg.characters';
const SCHEMA = 1;

function newId() {
  return (crypto.randomUUID?.() ?? `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`);
}

function validCharacter(c) {
  return c && typeof c.id === 'string' && typeof c.name === 'string' && Array.isArray(c.results)
    && c.results.every(r => r && typeof r.takenAt === 'string' && r.scored && r.scored.pairs);
}

function loadCharacters() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    if (data.schema !== SCHEMA || !Array.isArray(data.characters)) throw new Error('schema');
    // Keep the good ones; one broken record doesn't lose the rest.
    const good = data.characters.filter(validCharacter);
    if (good.length !== data.characters.length) {
      localStorage.setItem(`${STORE_KEY}.broken`, raw);
    }
    return good;
  } catch {
    localStorage.setItem(`${STORE_KEY}.broken`, raw);
    return [];
  }
}

let characters = loadCharacters();

function saveCharacters() {
  localStorage.setItem(STORE_KEY, JSON.stringify({ schema: SCHEMA, characters }));
}

const findCharacter = id => characters.find(c => c.id === id);

// ---------- shared rendering ----------

function sideName(pairId, side) {
  return findPair(pairId)[side].name;
}

function presenceWord(p) {
  if (p >= 0.6) return 'strong';
  if (p >= 0.3) return 'some';
  if (p > 0) return 'faint';
  return 'none';
}

function gauge(pairId, reading) {
  const pair = findPair(pairId);
  const hasLean = reading.lean !== null;
  const label = hasLean
    ? `${pair.face.name} ${pct(1 - reading.lean)}, ${pair.mirror.name} ${pct(reading.lean)}`
    : `${pair.face.name} and ${pair.mirror.name}: no reading yet`;
  return el('div', { class: `gauge${reading.lowEvidence ? ' low' : ''}` },
    el('div', { class: 'gauge-labels' },
      el('span', { class: 'face' }, pair.face.name),
      el('span', { class: 'mirror' }, pair.mirror.name)),
    el('div', { class: 'gauge-track', role: 'img', 'aria-label': label },
      hasLean ? el('span', { class: 'gauge-marker', style: `left:${(reading.lean * 100).toFixed(1)}%` }) : null),
    el('p', { class: 'gauge-note' },
      `Presence: ${presenceWord(reading.presence)}`,
      reading.lowEvidence ? ' · little evidence yet' : '',
      hasLean ? '' : ' · no reading yet'));
}

function gauges(scored) {
  return el('div', { class: 'gauges' }, pairs.map(p => gauge(p.id, scored.pairs[p.id])));
}

function pairLabel(id) {
  const p = findPair(id);
  return `${p.face.name} / ${p.mirror.name}`;
}

function leadingText(summary) {
  if (!summary.leading) return 'No clear reading yet.';
  return summary.blend
    ? `A blend: ${pairLabel(summary.leading)}, with ${pairLabel(summary.blend)}.`
    : `Leading: ${pairLabel(summary.leading)}.`;
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = el('textarea', { class: 'offscreen' }, text);
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  const before = button.textContent;
  button.textContent = 'Copied';
  setTimeout(() => { button.textContent = before; }, 1500);
}

// ---------- the five motivations ----------

function renderPairCards() {
  const host = document.getElementById('pair-cards');
  const sideBlock = (side, kind) => el('div', { class: `side ${kind}` },
    el('h4', {}, side.name),
    el('p', { class: 'core-q' }, side.question),
    el('ul', { class: 'beliefs' }, side.beliefs.map(b => el('li', {}, `“${b}”`))),
    el('p', { class: 'examples' },
      el('span', { class: 'tag' }, 'Soft'), side.examples.soft.join(', '),
      el('br'),
      el('span', { class: 'tag' }, 'Harsh'), side.examples.harsh.join(', ')));
  host.replaceChildren(...pairs.map(pair => el('article', { class: 'pair-card' },
    el('h3', {}, el('span', { class: 'face' }, pair.face.name), ' · ', el('span', { class: 'mirror' }, pair.mirror.name)),
    el('p', { class: 'limit' }, 'The limit the face accepts: ', el('strong', {}, pair.limit)),
    sideBlock(pair.face, 'face'),
    sideBlock(pair.mirror, 'mirror'))));
}

// ---------- characters ----------

function renderCharacters() {
  const host = document.getElementById('character-list');
  if (!characters.length) {
    host.replaceChildren(el('p', { class: 'empty' },
      'No characters yet. Add one here, or start the quiz below and name them there.'));
    return;
  }
  host.replaceChildren(...characters.map(characterCard));
}

function characterCard(c) {
  const latest = c.results.at(-1);
  const previous = c.results.at(-2);
  const card = el('article', { class: 'character-card' },
    el('header', {},
      el('h3', {}, c.name),
      el('div', { class: 'actions' },
        el('button', { type: 'button', onclick: () => startQuiz(c.id) }, latest ? 'Retake' : 'Take the quiz'),
        el('button', { type: 'button', onclick: () => renameCharacter(c.id) }, 'Rename'),
        el('button', { type: 'button', class: 'quiet', onclick: () => deleteCharacter(c.id) }, 'Delete'))));
  if (!latest) {
    card.append(el('p', { class: 'empty' }, 'No results yet.'));
    return card;
  }
  card.append(
    el('p', {}, leadingText(summarize(latest.scored)), ` Taken ${latest.takenAt}.`),
    gauges(latest.scored));
  if (previous) {
    const moves = compareResults(previous.scored, latest.scored)
      .filter(m => m.leanChange !== null && Math.abs(m.leanChange) >= 0.05)
      .map(m => `${pairLabel(m.pair)}: moved ${Math.round(Math.abs(m.leanChange) * 100)} points toward ${sideName(m.pair, m.leanChange > 0 ? 'mirror' : 'face')}`);
    card.append(el('div', { class: 'movement' },
      el('h4', {}, `Since ${previous.takenAt}`),
      moves.length ? el('ul', {}, moves.map(t => el('li', {}, t))) : el('p', {}, 'No clear movement.')));
  }
  card.append(el('details', { class: 'history' },
    el('summary', {}, `History (${c.results.length})`),
    el('ol', {}, c.results.map(r => el('li', {}, `${r.takenAt}: ${leadingText(summarize(r.scored))}`)))));
  return card;
}

function addCharacter(name) {
  const c = { id: newId(), name, createdAt: today(), results: [] };
  characters.push(c);
  saveCharacters();
  renderCharacters();
  return c;
}

function cleanName(name) {
  return (name ?? '').trim().slice(0, 60);
}

function renameCharacter(id) {
  const c = findCharacter(id);
  const name = cleanName(prompt('New name', c.name));
  if (!name) return;
  c.name = name;
  saveCharacters();
  renderCharacters();
}

function deleteCharacter(id) {
  const c = findCharacter(id);
  if (!confirm(`Delete ${c.name} and all their results? This can't be undone.`)) return;
  characters = characters.filter(x => x.id !== id);
  saveCharacters();
  renderCharacters();
  if (quiz.characterId === id) showStart();
}

function exportCharacters() {
  const blob = new Blob([JSON.stringify({ schema: SCHEMA, exportedAt: today(), characters }, null, 2)],
    { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: `thru-the-glass-characters-${today()}.json` });
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(a.href);
}

async function importCharacters(file, mode) {
  const status = document.getElementById('import-status');
  try {
    const data = JSON.parse(await file.text());
    if (data.schema !== SCHEMA || !Array.isArray(data.characters)) throw new Error('Not a Thru the Looking Glass export.');
    const incoming = data.characters.filter(validCharacter);
    const skipped = data.characters.length - incoming.length;
    if (mode === 'replace') {
      if (!confirm(`Replace all ${characters.length} saved characters with ${incoming.length} from the file?`)) return;
      characters = incoming;
    } else {
      const have = new Set(characters.map(c => c.id));
      const added = incoming.filter(c => !have.has(c.id));
      characters.push(...added);
      status.textContent = `Added ${added.length}; ${incoming.length - added.length} were already here.`;
    }
    if (mode === 'replace') status.textContent = `Replaced with ${incoming.length} characters.`;
    if (skipped) status.textContent += ` ${skipped} broken record(s) skipped.`;
    saveCharacters();
    renderCharacters();
    refreshCharacterSelect();
  } catch (err) {
    status.textContent = `Couldn't import: ${err.message}`;
  }
}

// ---------- quiz ----------

const quiz = { characterId: null, answers: {}, history: [] };
const quizHost = () => document.getElementById('quiz-body');

function refreshCharacterSelect() {
  const select = document.getElementById('quiz-character');
  if (!select) return;
  select.replaceChildren(
    el('option', { value: '' }, 'A new character…'),
    ...characters.map(c => el('option', { value: c.id }, c.name)));
}

function showStart(preselect) {
  quiz.characterId = null;
  const nameInput = el('input', { id: 'quiz-new-name', maxlength: '60', autocomplete: 'off', placeholder: 'Their name' });
  const newRow = el('p', { class: 'row' }, el('label', { for: 'quiz-new-name' }, 'Name '), nameInput);
  const select = el('select', { id: 'quiz-character' });
  const error = el('p', { class: 'error', role: 'alert' });
  quizHost().replaceChildren(
    el('p', {}, 'Answer as your character would act now, not as you would, and not as they should. ',
      'Each time you take it, it starts blank.'),
    el('p', { class: 'row' }, el('label', { for: 'quiz-character' }, 'Who is looking into the glass? '), select),
    newRow,
    error,
    el('button', {
      type: 'button', class: 'primary', onclick: () => {
        let id = select.value;
        if (!id) {
          const name = cleanName(nameInput.value);
          if (!name) { error.textContent = 'Give the new character a name.'; nameInput.focus(); return; }
          id = addCharacter(name).id;
        }
        startQuiz(id);
      },
    }, 'Start'));
  refreshCharacterSelect();
  if (preselect) select.value = preselect;
  const sync = () => { newRow.hidden = Boolean(select.value); };
  select.addEventListener('change', sync);
  sync();
}

function startQuiz(characterId) {
  // Retakes start blank on purpose (CLAUDE.md): never prefill earlier answers.
  quiz.characterId = characterId;
  quiz.answers = {};
  quiz.history = [];
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
  showQuestion();
}

function showQuestion() {
  const { next } = walk(quiz.answers);
  if (!next) { showResults(); return; }
  const q = findQuestion(next);
  const c = findCharacter(quiz.characterId);
  const name = `q-${q.id}`;
  const nextButton = el('button', { type: 'submit', class: 'primary', disabled: true }, 'Next');
  const form = el('form', {
    class: 'question', onsubmit: e => {
      e.preventDefault();
      const picked = form.querySelector(`input[name="${name}"]:checked`);
      if (!picked) return;
      quiz.answers[q.id] = picked.value;
      quiz.history.push(q.id);
      showQuestion();
    },
  },
  el('fieldset', {},
    el('legend', { tabindex: '-1' }, q.prompt),
    q.options.map(o => el('label', { class: 'option' },
      el('input', { type: 'radio', name, value: o.id, onchange: () => { nextButton.disabled = false; } }),
      el('span', {}, `“${o.text}”`)))),
  el('div', { class: 'quiz-nav' },
    el('button', { type: 'button', disabled: !quiz.history.length, onclick: goBack }, 'Back'),
    nextButton));
  quizHost().replaceChildren(
    el('p', { class: 'progress' },
      `${c.name} · Question ${quiz.history.length + 1}`,
      q.status !== 'settled' ? el('span', { class: 'status' }, `${q.status}: may change`) : null),
    form);
  form.querySelector('legend').focus();
}

function goBack() {
  const last = quiz.history.pop();
  if (last) delete quiz.answers[last];
  showQuestion();
}

function showResults() {
  const c = findCharacter(quiz.characterId);
  const scored = scoreAnswers(quiz.answers);
  const summary = summarize(scored);
  const takenAt = today();
  c.results.push({
    takenAt, appVersion, modelVersion: MODEL_VERSION,
    answers: { ...quiz.answers }, asked: scored.asked, scored,
  });
  saveCharacters();
  renderCharacters();

  const copyButton = el('button', { type: 'button' }, 'Copy summary');
  copyButton.addEventListener('click', () => copyText(summaryText(c.name, takenAt, scored), copyButton));
  const why = summary.why.map(w => {
    const q = findQuestion(w.question);
    const o = q.options.find(x => x.id === w.option);
    return el('li', {}, el('span', { class: 'why-q' }, q.prompt), ' ', `“${o.text}”`);
  });
  quizHost().replaceChildren(
    el('div', { class: 'results', role: 'status' },
      el('h3', { tabindex: '-1' }, `${c.name}: ${leadingText(summary)}`),
      el('p', {}, 'Each gauge shows where the character sits between a face and its mirror. ',
        'Neither end is better. Pale gauges have little evidence so far.'),
      gauges(scored),
      why.length ? el('div', {}, el('h4', {}, 'Why'), el('ul', { class: 'why' }, why)) : null,
      el('p', { class: 'saved' }, `Saved to ${c.name} (${takenAt}).`),
      el('div', { class: 'quiz-nav' },
        copyButton,
        el('button', { type: 'button', onclick: () => startQuiz(c.id) }, 'Retake'),
        el('button', { type: 'button', onclick: () => { showStart(c.id); document.getElementById('characters').scrollIntoView({ behavior: 'smooth' }); } }, 'See all characters'))));
  quizHost().querySelector('h3').focus();
}

// ---------- wiring ----------

function wireCharacterForm() {
  const form = document.getElementById('new-character');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    const name = cleanName(input.value);
    if (!name) { input.focus(); return; }
    addCharacter(name);
    input.value = '';
    refreshCharacterSelect();
  });
  document.getElementById('export').addEventListener('click', exportCharacters);
  for (const mode of ['add', 'replace']) {
    const input = document.getElementById(`import-${mode}`);
    input.addEventListener('change', () => {
      if (input.files[0]) importCharacters(input.files[0], mode);
      input.value = '';
    });
  }
}

renderPairCards();
wireCharacterForm();
renderCharacters();
showStart();
