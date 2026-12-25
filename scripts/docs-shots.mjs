/**
 * Takes the pictures of the guides from a running BookCore, with numbered marks drawn around what each guide points
 * to, and keeps each at the widths the site serves.
 *
 * Usage: BOOKCORE_URL=http://localhost:6090 BOOKCORE_USER=name BOOKCORE_PASSWORD=… [BOOKCORE_HIDE=file.json]
 *        node scripts/docs-shots.mjs [NAME…]
 *
 * The pictures are taken from a demo BookCore holding public-domain titles only. BOOKCORE_HIDE names a JSON file of
 * {"swap": [[text, shown instead], …], "forbid": [text, …]}: each swap's text is replaced in the page as shown
 * (folders of the demo, for example), and a picture fails if any forbidden text, or a swap's text, can still be read.
 * Home folders and a Mac's name always fail a picture.
 *
 * It only looks: once signed in, every request but GET and HEAD is refused before it leaves the browser, so nothing
 * on the server can be changed. The one exception is a request a shot names in `searches`, for the demo BookCore: a
 * search such as looking up a title's details, which is sent as POST but changes nothing, or a sign-in code for a
 * phone, which expires by itself. Each picture is listed in scripts/docs-shots.json: the page, what to press first (a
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
const address = process.env.BOOKCORE_URL ?? 'http://localhost:6090';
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
/** Requests a shot may send as POST, by the path they are sent to: searches, which change nothing, and the like */
let searches = [];
await context.route('**/*', (route) =>
	['GET', 'HEAD'].includes(route.request().method()) || searches.some((path) => new URL(route.request().url()).pathname.endsWith(path))
		? route.continue()
		: route.abort('blockedbyclient')
);

/** Draws a numbered mark around each element named, over the page, where the guide's text refers to it by number */
async function mark(marks) {
	const boxes = [];
	for (const { selector, number, pad = 8, side = 'corner' } of marks) {
		const found = page.locator(selector).first();
		const box = await found.boundingBox();
		if (!box) throw new Error(`Nothing shown at ${selector}`);
		boxes.push({ ...box, number, pad, side });
	}
	await page.evaluate((boxes) => {
		const layer = document.createElement('div');
		layer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none';
		document.body.append(layer);
		// Over an open modal dialog, which no z-index reaches, the marks are a popover of their own, shown above it
		const modal = document.querySelector('dialog:modal') !== null;
		if (modal) {
			layer.popover = 'manual';
			layer.style.cssText += ';position:fixed;inset:0 auto auto 0;margin:0;padding:0;border:0;overflow:visible;background:none';
			layer.showPopover();
		}
		for (const { x, y, width, height, number, pad, side } of boxes) {
			const left = x + (modal ? 0 : scrollX) - pad;
			const top = y + (modal ? 0 : scrollY) - pad;
			const ring = document.createElement('div');
			ring.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${width + 2 * pad}px;height:${height + 2 * pad}px;border:3px solid #ff9f1a;border-radius:6px;box-shadow:0 0 0 2px #111,inset 0 0 0 1px #111`;
			const badge = document.createElement('div');
			badge.textContent = String(number);
			// The badge sits on the ring's top left corner, or, with side left or right, beside the ring, clear of the text
			const beside = side === 'left' ? left - 36 : side === 'right' ? left + width + 2 * pad + 8 : left - 14;
			const across = Math.max(2, Math.min(beside, document.documentElement.scrollWidth - 32));
			const down = side === 'corner' ? Math.max(2, top - 14) : top + (height + 2 * pad) / 2 - 14;
			badge.style.cssText = `position:absolute;left:${across}px;top:${down}px;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:#ff9f1a;color:#111;border:2px solid #111;font:700 16px/1 system-ui,sans-serif;box-shadow:0 0 0 2px #fff`;
			layer.append(ring, badge);
		}
	}, boxes);
}

/** Text replaced in the page as shown, and text no picture may show */
const hide = process.env.BOOKCORE_HIDE ? JSON.parse(readFileSync(process.env.BOOKCORE_HIDE, 'utf8')) : {};
const NEUTRAL = (hide.swap ?? []).map(([find, put]) => ({ find, put }));
const FORBIDDEN = [...(hide.forbid ?? []), '/Users/', 'MacBook'];

/** Puts neutral text in place of personal names in the page's text, fields and labels */
async function neutralize() {
	await page.evaluate((neutral) => {
		const swap = (text) => neutral.reduce((done, { find, put }) => done.replaceAll(find, put), text);
		const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
		for (let node = walker.nextNode(); node; node = walker.nextNode()) node.nodeValue = swap(node.nodeValue);
		// A path broken into pieces with <wbr> after each slash is put together, swapped, and broken the same way again
		const pieced = [...document.body.querySelectorAll('*')].filter(
			(one) =>
				swap(one.textContent) !== one.textContent &&
				![...one.children].some((child) => swap(child.textContent) !== child.textContent)
		);
		for (const one of pieced) {
			const parts = swap(one.textContent).split('/');
			one.replaceChildren(...parts.flatMap((part, at) => (at < parts.length - 1 ? [part, '/', document.createElement('wbr')] : [part])));
		}
		for (const field of document.querySelectorAll('input, textarea')) field.value = swap(field.value);
		for (const named of document.querySelectorAll('[title], [alt], [aria-label], [placeholder], [value]'))
			for (const name of ['title', 'alt', 'aria-label', 'placeholder', 'value'])
				if (named.hasAttribute(name)) named.setAttribute(name, swap(named.getAttribute(name)));
	}, NEUTRAL);
}

/** Fails if a personal name can still be read in the page, in its text or in a field */
async function checkNeutral(name) {
	const left = await page.evaluate(({ neutral, forbidden }) => {
		const fields = [...document.querySelectorAll('input, textarea')].map((field) => field.value);
		const seen = [document.body.innerText, ...fields].join('\n');
		// Each text counts as whole words, so that a short name isn't found inside a longer word
		const said = (find) =>
			new RegExp(`(?<![\\p{L}\\p{N}])${find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'iu').test(seen);
		return [...neutral.map(({ find }) => find), ...forbidden].filter(said);
	}, { neutral: NEUTRAL, forbidden: FORBIDDEN });
	if (left.length) throw new Error(`${name}: still in the page: ${left.join(', ')}`);
}

/** Left out of every picture: the warning that the test server was once reached over plain http, which is about that server, not the page shown */
const ALWAYS = 'section[aria-labelledby="plain-http-heading"], section[aria-labelledby="plain-addresses-heading"] { display: none !important; }';

const sizes = JSON.parse(readFileSync(sizesFile, 'utf8'));
for (const shot of shots) {
	if (asked.length && !asked.includes(shot.name)) continue;
	await page.setViewportSize({ width: shot.width ?? 1280, height: shot.viewport ?? 800 });
	await page.goto(`${address}${shot.path}`, { waitUntil: 'networkidle' });
	await page.addStyleTag({
		content: `*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; } ${ALWAYS}`
	});
	searches = shot.searches ?? [];
	for (const step of shot.steps ?? []) {
		if (step.click) await page.locator(step.click).first().click();
		if (step.select) await page.locator(step.select).first().selectOption({ label: step.label });
		if (step.fill) await page.locator(step.fill).first().fill(step.text);
		if (step.wait) await page.locator(step.wait).first().waitFor();
		if (step.scroll) await page.locator(step.scroll).first().scrollIntoViewIfNeeded();
		if (step.key) await page.keyboard.press(step.key);
		// Selects text by dragging across it, as a reader does: across the words given, or from [x, y] to [x, y]
		if (step.dragText) {
			// The reader's pages are drawn in shadow roots, so those are looked in too, for the first shown on screen
			step.drag = await page.evaluate((words) => {
				const find = (root) => {
					const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
					for (let node = walker.nextNode(); node; node = walker.nextNode()) {
						if (node.nodeType === Node.ELEMENT_NODE) {
							const inner = node.shadowRoot && find(node.shadowRoot);
							if (inner) return inner;
							continue;
						}
						const at = node.textContent.indexOf(words);
						if (at < 0) continue;
						const range = document.createRange();
						range.setStart(node, at);
						range.setEnd(node, at + words.length);
						const box = range.getBoundingClientRect();
						if (box.width === 0 || box.right < 0 || box.left > innerWidth) continue;
						const y = box.top + box.height / 2;
						return [[box.left + 1, y], [box.right - 1, y]];
					}
					return null;
				};
				const found = find(document.body);
				if (!found) throw new Error(`No text shown reads ${words}`);
				return found;
			}, step.dragText);
		}
		if (step.drag) {
			const [[fromX, fromY], [toX, toY]] = step.drag;
			await page.mouse.move(fromX, fromY);
			await page.mouse.down();
			await page.mouse.move(toX, toY, { steps: 12 });
			await page.mouse.up();
		}
		await page.waitForTimeout(step.pause ?? 300);
	}
	// A full-page picture is taken from the top; a menu that closes on scrolling is shot where it opened
	if (!shot.keepScroll) await page.evaluate(() => scrollTo(0, 0));
	await neutralize();
	await checkNeutral(shot.name);
	// Text that names people, and pictures from titles, are blurred: they are no part of what the guide shows
	for (const blurred of shot.blur ?? []) await page.locator(blurred).evaluateAll((all) => all.forEach((one) => (one.style.filter = 'blur(6px)')));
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
	// A full-page picture resizes the window, which closes an open menu: one is taken from the window as it is
	if (shot.keepScroll && shot.from) clip.y -= await page.evaluate(() => scrollY);
	await page.screenshot({ path: png, clip, fullPage: !shot.keepScroll });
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
