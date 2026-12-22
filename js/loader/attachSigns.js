// Question images: gives every question with a `sign` its display size and alt text as `_sign`
// ([width, height, alt], from the GENERATED js/data/signImages.js). The table is imported only
// when a loaded list has a sign (one small file, about 6 KB gzipped; a literal import, so the
// offline crawl keeps it in the shared shell). If it cannot load, signImgHtml.js still draws the
// sign with a plain alt. Returns the same list.
export async function attachSigns(list) {
  if (!list.some(q => q.sign && !q._sign)) return list;
  let SIGN_IMAGES;
  try { ({ SIGN_IMAGES } = await import('../data/signImages.js')); } catch (_) { return list; }
  for (const q of list) if (q.sign && SIGN_IMAGES[q.sign]) q._sign = SIGN_IMAGES[q.sign];
  return list;
}
