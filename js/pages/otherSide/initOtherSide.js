// The Other Side hub (/skills/, scripts/build-other-side.mjs): everything is static HTML; this
// makes the warm-up (Mental math and Is this rude? slides) playable, turns on the subject filter and fills the passport
// stamps from this browser's own progress. Loaded only on the hub.
import { bindWarmUp } from './bindWarmUp.js';
import { bindRudeWarm } from './bindRudeWarm.js';
import { bindWarmTabs } from './bindWarmTabs.js';
import { filterSkills } from './filterSkills.js';
import { paintPassport } from './paintPassport.js';

function initOtherSide() {
  const warm = document.getElementById('os-warm');
  if (warm) {
    bindWarmUp(warm.querySelector('#os-warm-math'));
    bindRudeWarm(warm.querySelector('#os-warm-rude'));
    bindWarmTabs(warm);
  }
  const all = document.getElementById('all-skills');
  if (all) {
    for (const b of all.querySelectorAll('.os-filter button')) b.disabled = false;
    all.querySelector('.os-filter').addEventListener('click', e => {
      const b = e.target.closest('button[data-group]');
      if (b) filterSkills(all, b.dataset.group);
    });
  }
  const pass = document.getElementById('os-pass');
  if (pass) paintPassport(pass);
}

initOtherSide();
