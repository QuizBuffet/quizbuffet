// The class quiz builder on /teachers/ (see "Teacher links" in CLAUDE.md): pick a test, filter by
// topic and difficulty, tick questions or add some at random (several tests can be mixed), set a
// time limit and answer mode, then Create gives the link, QR code and quiz ID. ?t=<slug> on the
// page preselects a test (the "For teachers" link on each test page).
import { CLASS } from '../../data/classQuiz.js';
import { certifications } from '../../data/certifications/index.js';
import { loadCounts } from '../../data/counts/loadCounts.js';
import { builderFormHtml } from './builderFormHtml.js';
import { builderRowHtml } from './builderRowHtml.js';
import { builderPickedHtml } from './builderPickedHtml.js';
import { loadBuilderPool } from './loadBuilderPool.js';
import { pickRandom } from './pickRandom.js';
import { classSpecFromPicked } from './classSpecFromPicked.js';
import { renderLinkOut } from './renderLinkOut.js';
import { renderSavedLinks } from './renderSavedLinks.js';
import { esc } from '../class/esc.js';
import { t } from '../../i18n/t.js';

export async function renderBuilder(el) {
  const counts = await loadCounts();
  const certs = certifications.filter(c => !counts?.perCert || counts.perCert[c.slug] > 0).sort((a, b) => a.name.localeCompare(b.name));
  const want = new URLSearchParams(location.search).get('t');
  const s = { cert: certs.find(c => c.slug === want) || certs[0], pool: [], shown: CLASS.PAGE, picked: [] };
  el.innerHTML = builderFormHtml(certs, s.cert.slug);
  const $ = id => el.querySelector(`#${id}`);
  const keyOf = (slug, q) => `${slug}|${q._di}|${q.id}`;
  const pickedKeys = () => new Set(s.picked.map(p => `${p.slug}|${p.di}|${p.id}`));
  const filtered = () => s.pool.filter(q => $('tch-diff').value === 'all' || q.difficulty === $('tch-diff').value);
  const add = q => { if (s.picked.length < CLASS.MAX) s.picked.push({ slug: s.cert.slug, cert: s.cert.code || s.cert.name, di: q._di, id: q.id, text: String(q.text) }); };

  const drawPicked = () => {
    $('tch-picked-title').textContent = t('teach.step2', { n: s.picked.length, max: CLASS.MAX });
    $('tch-picked').innerHTML = builderPickedHtml(s.picked);
    $('tch-clear').hidden = !s.picked.length;
  };
  const drawList = () => {
    const list = filtered();
    const keys = pickedKeys();
    $('tch-count').textContent = t('teach.listCount', { shown: Math.min(s.shown, list.length), count: list.length });
    $('tch-list').innerHTML = list.slice(0, s.shown).map(q => builderRowHtml(q, s.cert.slug, keys.has(keyOf(s.cert.slug, q)))).join('');
    $('tch-more').hidden = list.length <= s.shown;
  };
  const loadPool = async () => {
    $('tch-count').textContent = t('teach.loading');
    $('tch-list').innerHTML = '';
    const cert = s.cert, topic = $('tch-topic').value;
    const pool = await loadBuilderPool(cert, topic);
    if (cert !== s.cert || topic !== $('tch-topic').value) return;
    s.pool = pool;
    s.shown = CLASS.PAGE;
    drawList();
  };
  const setTopics = () => {
    $('tch-topic').innerHTML = `<option value="all">${t('teach.topicAll')}</option>${s.cert.domains.map((d, i) => `<option value="${i + 1}">${esc(d.name)}</option>`).join('')}`;
  };

  $('tch-test').addEventListener('change', () => { s.cert = certs.find(c => c.slug === $('tch-test').value); setTopics(); loadPool(); });
  $('tch-topic').addEventListener('change', loadPool);
  $('tch-diff').addEventListener('change', () => { s.shown = CLASS.PAGE; drawList(); });
  $('tch-more').addEventListener('click', () => { s.shown += CLASS.PAGE; drawList(); });
  $('tch-list').addEventListener('change', e => {
    const box = e.target.closest('input[data-k]');
    if (!box) return;
    const [slug, di, id] = box.dataset.k.split('|');
    const i = s.picked.findIndex(p => p.slug === slug && p.di === Number(di) && p.id === Number(id));
    if (box.checked && i < 0) {
      if (s.picked.length >= CLASS.MAX) { box.checked = false; $('tch-err').textContent = t('teach.tooMany', { max: CLASS.MAX }); return; }
      add(s.pool.find(q => q._di === Number(di) && q.id === Number(id)));
    } else if (!box.checked && i >= 0) s.picked.splice(i, 1);
    $('tch-err').textContent = '';
    drawPicked();
  });
  $('tch-random').addEventListener('click', () => {
    const keys = pickedKeys();
    const n = Math.min(Number($('tch-n').value) || CLASS.DEFAULT, CLASS.MAX - s.picked.length);
    const picks = pickRandom(filtered(), n, q => keys.has(keyOf(s.cert.slug, q)));
    picks.forEach(add);
    $('tch-err').textContent = n <= 0 ? t('teach.tooMany', { max: CLASS.MAX }) : '';
    drawPicked();
    drawList();
  });
  $('tch-picked').addEventListener('click', e => {
    const b = e.target.closest('[data-rm]');
    if (!b) return;
    s.picked.splice(Number(b.dataset.rm), 1);
    drawPicked();
    drawList();
  });
  $('tch-clear').addEventListener('click', () => { s.picked = []; drawPicked(); drawList(); });
  $('tch-make').addEventListener('click', () => {
    if (!s.picked.length) { $('tch-err').textContent = t('teach.pickFirst'); return; }
    $('tch-err').textContent = '';
    const spec = classSpecFromPicked(s.picked, {
      title: $('tch-title').value.trim().slice(0, CLASS.TITLE_MAX),
      minutes: Number($('tch-time').value) || 0,
      endOnly: $('tch-mode').value === '1',
    });
    renderLinkOut($('tch-out'), spec);
    renderSavedLinks($('tch-saved'));
  });

  setTopics();
  drawPicked();
  renderSavedLinks($('tch-saved'));
  await loadPool();
}
