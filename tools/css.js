// The live site has a lot of old global CSS. This makes every rule of home.css and extra.css win against it,
// exactly like the real build does, so you can write plain selectors and never need !important.
const clean = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
function sel(q) {
  q = q.trim(); let head = 'html body ';
  if (q.startsWith('.klar0 ')) { head = 'html body:not(.sd-klar) '; q = q.slice(7); } // "Bold" theme only
  else if (q.startsWith('.sdl4 ')) { head = 'html.sd-l4 body '; q = q.slice(6); }
  const e = (q.match(/::[a-z-]+$/) || [''])[0];
  return head + q.slice(0, q.length - e.length) + ':not(#u#u#u)' + e;
}
function decl(d) {
  if (/(^|;)\s*color:/.test(d)) d += ';-webkit-text-fill-color:currentColor';
  return d.split(';').map(x => x.trim()).filter(Boolean).map(x => x.startsWith('--') || x.includes('!important') ? x : x + '!important').join(';');
}
function boost(t) {
  t = clean(t); let o = '', i = 0;
  if ((t.match(/{/g) || []).length !== (t.match(/}/g) || []).length) throw new Error('CSS: { and } do not match');
  while (i < t.length) {
    const j = t.indexOf('{', i); if (j < 0) break;
    const k = t.slice(i, j).trim(); let n = 1, q = j + 1;
    while (n) { if (t[q] === '{') n++; else if (t[q] === '}') n--; q++; }
    const r = t.slice(j + 1, q - 1); i = q;
    if (k.startsWith('@keyframes') || k.startsWith('@font-face')) o += k + '{' + r + '}';
    else if (k.startsWith('@')) o += k + '{' + boost(r) + '}';
    else o += k.split(',').map(sel).join(',') + '{' + decl(r) + '}';
  }
  return o;
}
module.exports = { boost };
