// node preview.mjs <dist dir> <out dir>: the built game as a private page with a made-up town.
import { cpSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
const [dist, out] = process.argv.slice(2);
cpSync(dist, out, { recursive: true });
const save = JSON.parse(readFileSync('tests/persistence/fixtures/lived-in-v60.json', 'utf8'));
save.look.name = 'Juniper';
save.player = { ...save.player, zone: 'town', tx: 4, ty: 12, facing: 'down' };
save.candy = 2400;
for (const f of Object.values(save.friends)) f.points = Math.max(f.points, 60);
const text = JSON.stringify(save);
const font = (f) =>
  `url(data:font/woff2;base64,${readFileSync(`${dist}/fonts/${f}.woff2`).toString('base64')}) format('woff2')`;
const face = (n, w, f, more = '') =>
  `@font-face{font-family:'${n}';font-weight:${w};src:${font(f)};${more}}`;
const signs = 'unicode-range:U+0000-00D6,U+00D8-FFFF;';
const boot = `
<style>${face('Londrina Solid', 400, 'londrina-solid-latin-400-normal', signs)}${face('Londrina Solid', 900, 'londrina-solid-latin-900-normal', signs)}${face('Andika', 400, 'andika-latin-400-normal', 'size-adjust:94%;')}${face('Andika', 700, 'andika-latin-700-normal', 'size-adjust:94%;')}
#when{position:fixed;left:0;top:50%;z-index:2147483000;transform:translateY(-50%);font-family:Andika,sans-serif}
#when>button{display:block;width:34px;height:56px;border:0;border-radius:0 12px 12px 0;background:#fff6e2;box-shadow:0 2px 8px #0006;padding:0 3px 0 0;cursor:pointer}
#when svg{display:block;margin:auto}
#when div{position:absolute;left:0;top:50%;transform:translateY(-50%);width:230px;padding:14px;border-radius:0 18px 16px 0;background:#fff6e2;color:#3b2150;box-shadow:0 4px 18px #0008}
#when div[hidden]{display:none}
#when p{margin:0 0 8px;font-size:15px;line-height:1.35}
#when div button{display:block;width:100%;min-height:44px;margin-top:6px;border:0;border-radius:12px;background:#fffdf6;color:#3b2150;font:400 18px 'Londrina Solid',sans-serif;box-shadow:0 2px 0 #dcc49a;cursor:pointer}
#when div button[aria-pressed=true]{background:#ffcf6b}
#when button:focus-visible{outline:3px solid #f49b43}
</style>
<script>{
  const Real = Date, K = 'preview:';
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const SCENES = {
    october: ['An October evening', '2026-10-24T19:10:00'],
    day: ['An October afternoon', '2026-10-24T13:30:00'],
    night: ['Halloween night', '2026-10-31T21:00:00'],
    snow: ['A snowy afternoon', '2027-01-09T14:00:00'],
    spring: ['A spring morning', '2027-04-17T10:00:00'],
    now: ['Right now', null],
  };
  let scene = get(K + 'scene');
  if (!(scene in SCENES)) scene = 'october';
  const at = SCENES[scene][1];
  const off = at ? new Real(at).getTime() - Real.now() : 0;
  if (off) {
    class Then extends Real {
      constructor(...a) { a.length ? super(...a) : super(Real.now() + off); }
      static now() { return Real.now() + off; }
    }
    window.Date = Then;
  }
  const SEED = ${JSON.stringify(text).replaceAll('<', '\\u003c')};
  const SAVE = 'mcfrancisville:save';
  if (get(K + 'for') !== scene || !get(SAVE)) {
    // Each time of year keeps a town of its own, so going back and forth never muddles one.
    const was = get(K + 'for');
    if (was && get(SAVE)) set(K + 'town:' + was, get(SAVE));
    set(SAVE, get(K + 'town:' + scene) ?? SEED);
    set(K + 'for', scene);
  }
  set('mcfrancisville:notesSeen', get('mcfrancisville:notesSeen') ?? '1.8');
  set('mcfrancisville:dedicationSeen', '1');
  set('mcfrancisville:installHintDismissedAt', String(Date.now()));
  addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('div');
    box.id = 'when';
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.setAttribute('aria-label', 'Preview: pick a time of year');
    tab.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b2150" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9" fill="#ffcf6b"/><path d="M12 7v5l3.5 2"/></svg>';
    const list = document.createElement('div');
    list.hidden = true;
    const words = document.createElement('p');
    words.textContent = 'Only in this preview: see the town at another time.';
    list.append(words);
    for (const [id, [name]] of Object.entries(SCENES)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.setAttribute('aria-pressed', String(id === scene));
      b.onclick = () => { if (id === scene) { list.hidden = true; return; } set(K + 'scene', id); location.reload(); };
      list.append(b);
    }
    tab.onclick = () => { list.hidden = false; };
    addEventListener('pointerdown', (e) => { if (!box.contains(e.target)) list.hidden = true; }, true);
    box.append(tab, list);
    document.body.append(box);
  });
}</script>`;
let html = readFileSync(`${dist}/index.html`, 'utf8');
html = html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<link\s+rel="(apple-touch-startup-image|preload|manifest)"[\s\S]*?\/?>/g, '')
  .replace(
    /<title>[^<]*<\/title>/,
    `<title>McFrancisVille, new look</title>\n<meta name="claude:search" content="A playable preview of McFrancisVille, a cozy little spooky town game, in its new cut-paper storybook look. Tap to walk, garden, fish, shop and decorate; a tab on the left edge changes the time of year. The town in it is made up for trying things out.">${boot}`,
  );
writeFileSync(`${out}/index.html`, html);
rmSync(`${out}/splash`, { recursive: true, force: true });
for (const f of ['sw.js', 'manifest.webmanifest']) rmSync(`${out}/${f}`, { force: true });
console.log(readdirSync(out, { recursive: true }).join(' '), html.length);
