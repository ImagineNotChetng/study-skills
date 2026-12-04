// Walk every screen of a built study page in headless Chromium and report problems.
// Usage: node scripts/check_page.mjs <page.html> [screenshot-dir]
// Needs Playwright: a local install, or a global one (found with `npm root -g`).
// Reports: page errors, console errors, KaTeX parse errors, screens that do not advance.
// Answers each question correctly using window.PAGE, so the walk reaches the end screen.
// Exit code 1 when any problem is found.
import path from 'node:path';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch {
  pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
}
const { chromium } = pw;

const [file, shots] = process.argv.slice(2);
if (!file) { console.error('usage: node check_page.mjs <page.html> [screenshot-dir]'); process.exit(2); }
if (shots) fs.mkdirSync(shots, { recursive: true });
const problems = [];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +(process.env.VW || 1920), height: +(process.env.VH || 1080) } });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
await page.goto('file://' + path.resolve(file));
await page.evaluate(() => localStorage.clear());
await page.reload();

const screens = await page.evaluate(() => window.PAGE.screens.map((s) => ({ id: s.id, type: s.type, answer: s.answer, steps: s.lines ? s.lines.length : 0 })));
for (let i = 0; i < screens.length; i++) {
  const sc = screens[i];
  const count = await page.textContent('#count');
  if (!count.startsWith(`${i + 1} /`)) { problems.push(`screen ${sc.id}: expected ${i + 1}, counter says ${count}`); break; }
  const bad = await page.$$eval('.katex-error', (els) => els.map((e) => e.getAttribute('title') || e.textContent));
  bad.forEach((b) => problems.push(`screen ${sc.id}: KaTeX error: ${b}`));
  if (sc.type === 'steps') for (let k = 1; k < sc.steps; k++) await page.click('#next');
  if (sc.type === 'mc') await page.click(`.opt[data-k="${sc.answer}"]`);
  if (sc.type === 'circle') { for (const k of sc.answer) await page.click(`.pick[data-k="${k}"]`); await page.click('#next'); }
  const bad2 = await page.$$eval('.katex-error', (els) => els.map((e) => e.getAttribute('title') || e.textContent));
  bad2.filter((b) => !bad.includes(b)).forEach((b) => problems.push(`screen ${sc.id}: KaTeX error: ${b}`));
  if (shots) { await page.waitForTimeout(900); await page.screenshot({ path: path.join(shots, `${String(i + 1).padStart(2, '0')}-${sc.id}.png`), fullPage: true }); }
  if (sc.type === 'mc' || sc.type === 'circle') {
    const ok = await page.$eval('#fb .box', (e) => e.classList.contains('good')).catch(() => false);
    if (!ok) problems.push(`screen ${sc.id}: correct answer not graded as correct`);
  }
  if (sc.type !== 'end') await page.click('#next');
}
await browser.close();
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log(`ok: ${screens.length} screens, no errors`);
