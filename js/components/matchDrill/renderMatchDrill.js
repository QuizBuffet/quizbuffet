// Generic matching game: pick N items, show N + EXTRA choices (definitions/purposes).
// Used by both Acronym Match and Service Match. Each item is {a, d}: term and what to match it to.
import { t } from '../../i18n/t.js';

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ROUND = 5;
const EXTRA = 5;
const HINT_KEYS = { acronym: 'drill.hintAcronym', service: 'drill.hintService', term: 'drill.hintTerm' };

// Lazy-init shared AudioContext. iOS Safari requires the first node to be created
// inside a user-gesture handler, which is the case here (every play() is inside a click).
let _audioCtx = null;
function audioCtx() {
  if (_audioCtx) return _audioCtx;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  _audioCtx = new Ctor();
  return _audioCtx;
}

function playTone(freqs, durMs, type = 'sine') {
  const ctx = audioCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  const t0 = ctx.currentTime;
  const dur = durMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  if (Array.isArray(freqs)) {
    osc.frequency.setValueAtTime(freqs[0], t0);
    osc.frequency.linearRampToValueAtTime(freqs[freqs.length - 1], t0 + dur);
  } else {
    osc.frequency.setValueAtTime(freqs, t0);
  }
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

// Each drill gets its own sonic identity so a user playing both can tell them apart by ear.
const SOUND_PROFILES = {
  // Acronym Match: clean, vocal-feeling sine tones (abstract / linguistic).
  acronym: {
    correct: { freqs: [660, 990],   dur: 140, type: 'sine' },     // bright ascending chime
    wrong:   { freqs: [220, 175],   dur: 180, type: 'sawtooth' }, // short low buzz
  },
  // Service Match: brighter, more "digital" triangle/square (technical / system-y).
  service: {
    correct: { freqs: [880, 1320],  dur: 130, type: 'triangle' }, // crisp digital ding
    wrong:   { freqs: [180, 130],   dur: 200, type: 'square' },   // dull tech thud
  },
};

function playCorrect(profile) {
  const cfg = (SOUND_PROFILES[profile] || SOUND_PROFILES.acronym).correct;
  playTone(cfg.freqs, cfg.dur, cfg.type);
}
function playWrong(profile) {
  const cfg = (SOUND_PROFILES[profile] || SOUND_PROFILES.acronym).wrong;
  playTone(cfg.freqs, cfg.dur, cfg.type);
}

// head (optional): builds the section header from the hint's HTML, so the live "N left" hint
// can sit in the header (the cert page's cpHeadHtml); without it the drill draws its own <h3>.
export function renderMatchDrill({ mountId, heading, head, items, hintNoun = 'term', soundProfile = 'acronym' }) {
  const el = document.getElementById(mountId);
  if (!el || !items || items.length < ROUND + EXTRA) return;

  const pool = shuffle([...items]);
  let poolIdx = 0;
  let targets = [];
  let choices = [];
  let matched = new Set();
  let selected = null;
  let wrongThisRound = 0;
  let score = { rounds: 0, perfect: 0 };
  const hintKey = HINT_KEYS[hintNoun] || HINT_KEYS.term;
  const leftHint = () => t(hintKey, { count: ROUND - matched.size });
  const pickedHint = () => t('drill.matchHint', { term: targets[selected].a });

  function loadRound() {
    if (poolIdx + ROUND > pool.length) { shuffle(pool); poolIdx = 0; }
    targets = pool.slice(poolIdx, poolIdx + ROUND);
    poolIdx += ROUND;
    const targetDefs = new Set(targets.map(x => x.d));
    const extras = shuffle(pool.filter(x => !targetDefs.has(x.d))).slice(0, EXTRA);
    choices = shuffle([...targets, ...extras]);
    matched = new Set();
    selected = null;
    wrongThisRound = 0;
  }

  function render() {
    const done = matched.size === ROUND;
    const hint = done ? '' : (selected !== null ? pickedHint() : leftHint());
    el.innerHTML = head
      ? `${head(`<p class="acr-hint" aria-live="polite">${hint}</p>`)}${renderBody(done)}`
      : `<h3 class="acronym-toggle">${heading}</h3>${renderBody(done)}`;
    bind(done);
  }

  function renderBody(done) {
    if (done) {
      return `
        <div class="acr-wrap">
          <p class="acr-result">${wrongThisRound === 0 ? t('drill.perfect') : t('drill.complete')}</p>
          <p class="acr-score-line">${t('drill.perfectCount', { count: score.perfect })} · ${t('drill.roundCount', { count: score.rounds })}</p>
          <button class="random-btn" data-next>${t('drill.next')}</button>
        </div>`;
    }

    const hint = selected !== null ? pickedHint() : leftHint();
    const hintP = head ? '' : `<p class="acr-hint">${hint}</p>`;

    const termBtns = targets.map((t, i) => {
      const cls = matched.has(i) ? ' matched' : selected === i ? ' selected' : '';
      return `<button class="acr-term${cls}" data-i="${i}"${matched.has(i) ? ' disabled' : ''}>${t.a}</button>`;
    }).join('');

    const defBtns = choices.map((c, ci) => {
      const isMatched = [...matched].some(ti => targets[ti].d === c.d);
      return `<button class="acr-def${isMatched ? ' matched' : ''}" data-ci="${ci}"${isMatched ? ' disabled' : ''}>${c.d}</button>`;
    }).join('');

    return `
      <div class="acr-wrap">
        ${hintP}
        <div class="acr-terms">${termBtns}</div>
        <div class="acr-defs">${defBtns}</div>
      </div>`;
  }

  function bind(done) {
    if (done) {
      el.querySelector('[data-next]')?.addEventListener('click', () => { loadRound(); render(); });
      return;
    }

    el.querySelectorAll('.acr-term').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.i);
        selected = selected === i ? null : i;
        el.querySelectorAll('.acr-term').forEach(b => {
          b.classList.toggle('selected', parseInt(b.dataset.i) === selected && !matched.has(parseInt(b.dataset.i)));
        });
        el.querySelector('.acr-hint').innerHTML = selected !== null ? pickedHint() : leftHint();
      });
    });

    el.querySelectorAll('.acr-def').forEach(btn => {
      btn.addEventListener('click', () => {
        if (selected === null || btn.disabled || btn.classList.contains('wrong')) return;
        const ci = parseInt(btn.dataset.ci);
        if (targets[selected].d === choices[ci].d) {
          playCorrect(soundProfile);
          matched.add(selected);
          const ti = selected;
          selected = null;
          const tEl = el.querySelector(`.acr-term[data-i="${ti}"]`);
          tEl.classList.remove('selected');
          tEl.classList.add('matched');
          tEl.disabled = true;
          btn.classList.add('matched');
          btn.disabled = true;
          if (matched.size === ROUND) {
            score.rounds++;
            if (wrongThisRound === 0) score.perfect++;
            render();
          } else {
            el.querySelector('.acr-hint').innerHTML = leftHint();
          }
        } else {
          playWrong(soundProfile);
          wrongThisRound++;
          btn.classList.add('wrong');
          // Removal is locked to the CSS animation rather than a setTimeout so the
          // visual end and the class removal can't drift out of sync.
          btn.addEventListener('animationend', () => btn.classList.remove('wrong'), { once: true });
        }
      });
    });
  }

  loadRound();
  render();
}
