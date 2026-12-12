// Fetches one section file (data/toefl/<form>/<section>.json); null if it is missing or broken.
import { getForm } from './getForm.js';

export function loadSection(name) {
  return fetch(`/data/toefl/${getForm()}/${name}.json`)
    .then(r => (r.ok ? r.json() : null))
    .catch(() => null);
}
