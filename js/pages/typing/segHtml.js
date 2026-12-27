// A row of choice buttons (aria-pressed) under a group label: the language filter and the sort
// order of the library. `attr` is the data attribute a click is read from.
export function segHtml(label, attr, options, current) {
  return `<div class="typ-seg" role="group" aria-label="${label}">
      <span class="typ-seg-l" aria-hidden="true">${label}</span>${options.map(([id, text]) => `
      <button type="button" class="typ-seg-b" data-${attr}="${id}" aria-pressed="${id === current}">${text}</button>`).join('')}
    </div>`;
}
