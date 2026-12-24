/**
 * Takes the pictures of the guides from a running BookCore, with numbered marks drawn around what each guide points
 * to, and keeps each at the widths the site serves.
 *
 * Usage: BOOKCORE_URL=http://localhost:6060 BOOKCORE_USER=name BOOKCORE_PASSWORD=… node scripts/docs-shots.mjs [NAME…]
 *
 * It only looks: once signed in, every request but GET and HEAD is refused before it leaves the browser, so nothing
 * on the server can be changed. Each picture is listed in scripts/docs-shots.json: the page, what to press first (a
 * menu or a dialog that only opens), the marks, and the part of the page to keep.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium } from '@playwright/test';

const root = resolve(import.meta.dirname, '..');
const pictures = join(root, 'static', 'pictures', 'docs');
const sizesFile = join(root, 'src', 'lib', 'docs', 'shots.json');
const shots = JSON.parse(readFileSync(join(root, 'scripts', 'docs-shots.json'), 'utf8'));
const address = process.env.BOOKCORE_URL ?? 'http://localhost:6060';
const { BOOKCORE_USER: user, BOOKCORE_PASSWORD: password } = process.env;
if (!user || !password) throw new Error('Set BOOKCORE_USER and BOOKCORE_PASSWORD');

const WIDTHS = [720, 1280, 2560];
const asked = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), 'docs-shots-'));
mkdirSync(pictures, { recursive: true });

const browser = await chromium.launch(
	process.env.BROWSER_FILE ? { executablePath: process.env.BROWSER_FILE } : { channel: 'chrome' }
);
const context = await browser.newContext({
	viewport: { width: 1280, height: 800 },
	deviceScaleFactor: 2,
	colorScheme: 'dark',
	reducedMotion: 'reduce'
});
const page = await context.newPage();

await page.goto(`${address}/login`);
await page.locator('form[action="?/login"] input[name="username"]').fill(user);
await page.locator('form[action="?/login"] input[name="password"]').fill(password);
await Promise.all([page.waitForURL((url) => !url.pathname.startsWith('/login')), page.locator('form[action="?/login"] button[type="submit"]').click()]);

// From here on the browser may only ask, never change
await context.route('**/*', (route) =>
	['GET', 'HEAD'].includes(route.request().method()) ? route.continue() : route.abort('blockedbyclient')
);

/** Draws a numbered mark around each element named, over the page, where the guide's text refers to it by number */
async function mark(marks) {
	await page.evaluate((marks) => {
		const layer = document.createElement('div');
		layer.dataset.docsMarks = '';
		layer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none';
		document.body.append(layer);
		for (const { selector, number, pad = 4 } of marks) {
			const found = document.querySelector(selector);
			if (!found) throw new Error(`Nothing at ${selector}`);
			const box = found.getBoundingClientRect();
			const left = box.left + scrollX - pad;
			const top = box.top + scrollY - pad;
			const ring = document.createElement('div');
			ring.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${box.width + 2 * pad}px;height:${box.height + 2 * pad}px;border:3px solid #ff9f1a;border-radius:6px;box-shadow:0 0 0 2px #111,inset 0 0 0 1px #111`;
			const badge = document.createElement('div');
			badge.textContent = String(number);
			const x = Math.max(2, Math.min(left - 14, document.documentElement.scrollWidth - 32));
			const y = Math.max(2, top - 14);
			badge.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:#ff9f1a;color:#111;border:2px solid #111;font:700 16px/1 system-ui,sans-serif;box-shadow:0 0 0 2px #fff`;
			layer.append(ring, badge);
		}
	}, marks);
}

const sizes = JSON.parse(readFileSync(sizesFile, 'utf8'));
for (const shot of shots) {
	if (asked.length && !asked.includes(shot.name)) continue;
	await page.setViewportSize({ width: shot.width ?? 1280, height: shot.viewport ?? 800 });
	await page.goto(`${address}${shot.path}`, { waitUntil: 'networkidle' });
	await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; }' });
	for (const step of shot.steps ?? []) {
		if (step.click) await page.locator(step.click).first().click();
		if (step.fill) await page.locator(step.fill).first().fill(step.text);
		if (step.wait) await page.locator(step.wait).first().waitFor();
		if (step.scroll) await page.locator(step.scroll).first().scrollIntoViewIfNeeded();
		await page.waitForTimeout(step.pause ?? 300);
	}
	await mark(shot.marks ?? []);
	let clip;
	if (shot.from) {
		const box = await page.locator(shot.from).first().boundingBox();
		const scrolled = await page.evaluate(() => scrollY);
		const top = Math.max(0, box.y + scrolled - (shot.above ?? 16));
		clip = { x: 0, y: top, width: shot.width ?? 1280, height: shot.height ?? 800 };
	} else {
		clip = { x: 0, y: 0, width: shot.width ?? 1280, height: shot.height ?? 800 };
	}
	const full = await page.evaluate(() => document.documentElement.scrollHeight);
	clip.height = Math.min(clip.height, full - clip.y);
	const png = join(work, `${shot.name}.png`);
	await page.screenshot({ path: png, clip, fullPage: true });
	const width = Math.round(clip.width * 2);
	const height = Math.round(clip.height * 2);
	for (const kept of WIDTHS) {
		execFileSync('cwebp', ['-quiet', '-q', '82', '-resize', String(kept), '0', png, '-o', join(pictures, `${shot.name}-${kept}.webp`)]);
	}
	sizes[shot.name] = { width, height };
	console.log(`${shot.name}: ${width} by ${height}`);
}
const sorted = Object.fromEntries(Object.keys(sizes).sort().map((name) => [name, sizes[name]]));
writeFileSync(sizesFile, JSON.stringify(sorted, null, '\t') + '\n');
await browser.close();
