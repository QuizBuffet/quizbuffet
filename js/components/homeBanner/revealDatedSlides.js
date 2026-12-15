// Shows or hides the home banner slides that carry dates (data-from/data-to: a yearly 'MM-DD'
// season; data-until: a last 'YYYY-MM-DD' day). Dated slides ship hidden, so without JS they
// stay out. The build also inlines this function's own source right after the slot in
// index.html (homeBannerHtml.js), so it must stay self-contained: no imports, no outer names.
export function revealDatedSlides(root, now) {
  if (!root) return;
  now = now || new Date();
  var pad = function (v) { return (v < 10 ? '0' : '') + v; };
  var md = pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var ymd = now.getFullYear() + '-' + md;
  var list = root.querySelectorAll('[data-from],[data-until]');
  for (var i = 0; i < list.length; i++) {
    var from = list[i].getAttribute('data-from');
    var to = list[i].getAttribute('data-to') || '12-31';
    var until = list[i].getAttribute('data-until');
    var inSeason = !from || (from <= to ? md >= from && md <= to : md >= from || md <= to);
    list[i].hidden = !(inSeason && (!until || ymd <= until));
  }
}
