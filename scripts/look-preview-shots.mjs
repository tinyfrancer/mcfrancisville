// Temporary: opens the preview page as Cody's phone would, and takes its picture.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
mkdirSync('.smoke/preview', { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 760 },
  deviceScaleFactor: 3,
  hasTouch: true,
  isMobile: true,
  timezoneId: 'America/New_York',
});
const page = await context.newPage();
page.on('pageerror', (e) => console.log('ERROR', String(e).slice(0, 400)));
page.on('console', (m) => m.type() === 'error' && console.log('console', m.text().slice(0, 300)));
page.on('requestfailed', (r) => console.log('failed', r.url()));
const shot = (name) => page.screenshot({ path: `.smoke/preview/${name}.png` });
await page.goto('http://localhost:8099/', { waitUntil: 'load' });
await page.waitForTimeout(2500);
await shot('1-title');
await page.locator('.hud-title-begin').tap();
await page.waitForTimeout(5000);
await shot('2-town');
await page.touchscreen.tap(195, 520);
await page.waitForTimeout(3000);
await shot('3-walked');
for (const [name, label] of [
  ['4-snow', 'A snowy afternoon'],
  ['5-spring', 'A spring morning'],
  ['6-halloween', 'Halloween night'],
]) {
  await page.locator('#when > button').tap();
  await page.waitForTimeout(300);
  if (name === '4-snow') await shot('4-choices');
  await page.locator(`#when div button:text-is("${label}")`).tap();
  await page.waitForTimeout(3000);
  await page.locator('.hud-title-begin').tap();
  await page.waitForTimeout(4000);
  await shot(name);
  console.log(
    name,
    await page.evaluate(() => [
      new Date().toString(),
      JSON.parse(localStorage.getItem('mcfrancisville:save')).version,
    ]),
  );
}
await browser.close();
