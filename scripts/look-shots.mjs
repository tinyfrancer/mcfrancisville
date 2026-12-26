// Temporary: pictures of the new look on a phone-sized screen, for judging it. Removed before done.
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
mkdirSync('.smoke/look', { recursive: true });
const save = JSON.parse(readFileSync('tests/persistence/fixtures/lived-in-v60.json', 'utf8'));
const browser = await chromium.launch();
const only = process.argv.slice(2);
async function shot(
  name,
  {
    day = '2026-10-20',
    hour = 13,
    at = null,
    title = false,
    wide = false,
    weather = '',
    act = [],
    store = {},
  } = {},
) {
  if (only.length && !only.includes(name)) return;
  const size = wide ? { width: 844, height: 390 } : { width: 390, height: 844 };
  const ctx = await browser.newContext({
    viewport: size,
    deviceScaleFactor: 3,
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log(name, 'ERROR', String(e).slice(0, 400)));
  page.on(
    'console',
    (m) => m.type() === 'error' && console.log(name, 'console', m.text().slice(0, 300)),
  );
  const s = structuredClone(save);
  if (at) s.player = { ...s.player, ...at };
  await ctx.addInitScript(
    ([text, more]) => {
      localStorage.setItem('mcfrancisville:save', text);
      localStorage.setItem('mcfrancisville:dedicationSeen', '1');
      localStorage.setItem('mcfrancisville:notesSeen', '1.8');
      localStorage.setItem('mcfrancisville:installHintDismissedAt', String(Date.now()));
      for (const [k, v] of Object.entries(more))
        v ? localStorage.setItem(k, v) : localStorage.removeItem(k);
    },
    [JSON.stringify(s), store],
  );
  try {
    await page.goto(
      `http://localhost:5173/?loop=manual&hour=${hour}&day=${day}${weather ? `&weather=${weather}` : ''}${title ? '' : '&skiptitle'}`,
      { waitUntil: 'load', timeout: 60000 },
    );
    await page.waitForFunction(() => window.world && window.view, null, { timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    if (!title) {
      await page.evaluate(() => {
        document.querySelector('.hud-done')?.click();
        window.view.step(40, 60);
      });
      for (let i = 0; i < 30; i++) await page.evaluate(() => window.view.step(16, 1));
    }
    for (const a of act) {
      if (typeof a === 'string')
        await page.evaluate((sel) => {
          const el = [...document.querySelectorAll(sel)].at(-1);
          if (!el) throw new Error('no ' + sel);
          el.click();
        }, a);
      else await page.evaluate(a);
      await page.evaluate(() => window.view.step(40, 2));
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => {
      document.querySelector('.hud-toast')?.classList.remove('hud-toast-shown');
    });
    await page.waitForTimeout(700);
    await page.screenshot({ path: `.smoke/look/${name}.png` });
    console.log('ok', name);
  } catch (e) {
    console.log(name, 'FAILED', String(e).slice(0, 300));
  }
  await ctx.close();
}
await shot('title', { title: true });
await shot('title-wide', { title: true, wide: true });
await shot('dedication', {
  title: true,
  store: { 'mcfrancisville:dedicationSeen': '' },
  act: ['.hud-title-begin'],
});
await shot('town');
await shot('town-night', { hour: 21 });
await shot('town-snow', { hour: 17, day: '2026-12-27' });
await shot('town-rain', { weather: 'rain' });
await shot('town-fog', { weather: 'fog', hour: 18 });
await shot('town-wide', { wide: true });
await shot('bag', { act: ['.hud-bag-button'] });
await shot('bag-pick', { act: ['.hud-bag-button', '.hud-sheet .hud-slot:nth-child(3)'] });
await shot('map', { act: ['.hud-map-button'] });
await shot('map-world', { act: ['.hud-map-button', '.hud-sheet-tab:nth-child(2)'] });
await shot('calendar', { act: ['.hud-today'] });
await shot('neighbours', { act: ['.hud-neighbours'] });
await shot('closet', { act: ['.hud-closet'] });
await shot('cabinet', { act: ['.hud-cabinet'] });
await shot('settings', { act: ['.hud-settings'] });
await shot('camera', { act: ['.hud-camera-open'] });
await shot('more', { act: ['.hud-more'] });
await shot('home', { at: { zone: 'home', tx: 5, ty: 6 } });
await shot('home-decorate', { at: { zone: 'home', tx: 5, ty: 6 }, act: ['.hud-decorate'] });
await shot('bag-wide', { wide: true, act: ['.hud-bag-button'] });
await browser.close();
