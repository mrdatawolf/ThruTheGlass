// Page wiring: rendering, character storage, quiz flow.
// Model data and scoring live in motivation.js; keep this file DOM-only.
import { pairs } from './motivation.js';

function renderPairCards() {
  const host = document.getElementById('pair-cards');
  host.replaceChildren(...pairs.map(pair => {
    const card = document.createElement('article');
    card.className = 'pair-card';
    card.innerHTML = `
      <h3><span class="face"></span> · <span class="mirror"></span></h3>
      <p class="limit">The limit: <span></span></p>
      <p><strong class="face"></strong> <span class="face-q"></span></p>
      <p><strong class="mirror"></strong> <span class="mirror-q"></span></p>`;
    const [faceName, mirrorName] = card.querySelectorAll('h3 span');
    faceName.textContent = pair.face.name;
    mirrorName.textContent = pair.mirror.name;
    card.querySelector('.limit span').textContent = pair.limit;
    card.querySelector('strong.face').textContent = 'Face:';
    card.querySelector('.face-q').textContent = pair.face.question;
    card.querySelector('strong.mirror').textContent = 'Mirror:';
    card.querySelector('.mirror-q').textContent = pair.mirror.question;
    return card;
  }));
}

renderPairCards();
// TODO (PLAN.md): characters store, quiz, results, history, export/import.
