// Local preview of the Slesdrafts home page. No dependencies: node server.js
// Nothing here can reach the live site's accounts or data: the page may only talk to this server and the public map list (see CSP below).
const http = require('http'), fs = require('fs'), path = require('path');
const { boost } = require('./tools/css');
const PORT = +process.env.PORT || 5173, ROOT = __dirname;
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const TYPES = { '.js': 'application/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/json' };
const LIVE = 'https://slesdrafts.com';
// Pictures and fonts are not in the repo, they are loaded from the public site.
const MEDIA = /^\/(img|maps|brawlers|assets|beleg)\/[\w./%-]+\.(png|webp|jpg|jpeg|svg|mp4|ttf|woff2)$|^\/[\w-]+\.(png|jpg|svg|ico)$/;
const CSP = "connect-src 'self' https://api.brawlapi.com; form-action 'none'; frame-src 'none'";

function page(file) {
  const data = JSON.parse(read('base/stage-data.json'));
  const put = (html, mark, text) => { if (!html.includes(mark)) throw new Error('missing ' + mark + ' in ' + file); return html.split(mark).join(text); };
  const json = v => JSON.stringify(v).replace(/</g, '\\u003c');
  const js = read('home/home.js').split('/*@@S9@@*/null').join(json(data.maps)).split('/*@@F9@@*/null').join(json(data.drafts));
  let html = put(read(file), '/*@@HOME_JS@@*/', js);
  html = put(html, '/*@@HOME_CSS@@*/', boost(read('home/home.css')));
  return put(html, '<!--@@EXTRA@@-->', '<style id="extra-css">' + boost(read('home/extra.css')) + '</style><script>' + read('home/extra.js') + '</script>');
}

http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const send = (code, type, body) => { r.writeHead(code, { 'content-type': type, 'cache-control': 'no-store', 'content-security-policy': CSP }); r.end(body); };
  try {
    if (p === '/') return send(200, TYPES['.html'], page('base/desktop.html'));
    if (p === '/m' || p === '/m-voll') return send(200, TYPES['.html'], page('base/mobile.html'));
    if (p.startsWith('/.netlify/functions/')) { // sample answers, recorded once
      const f = 'base/api/' + p.split('/')[3].replace(/[^\w-]/g, '') + '.json';
      return fs.existsSync(path.join(ROOT, f)) ? send(200, TYPES['.json'], read(f)) : send(404, TYPES['.json'], '{}');
    }
    if (/^\/assets\/(s6|acx)\./.test(p)) return send(200, TYPES['.js'], '/* Slengine and other pages are not part of the preview */');
    if (MEDIA.test(p) && !p.includes('..')) { r.writeHead(302, { location: LIVE + p }); return r.end(); }
    const f = path.join(ROOT, 'base', path.normalize(p));
    if (f.startsWith(path.join(ROOT, 'base') + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile()) return send(200, TYPES[path.extname(f)] || 'application/octet-stream', fs.readFileSync(f));
    send(404, 'text/plain', 'not in the preview');
  } catch (e) { console.error(e.message); send(500, 'text/plain', e.message); }
}).listen(PORT, '127.0.0.1', () => console.log(`Desktop  http://localhost:${PORT}/\nMobile   http://localhost:${PORT}/m`));
