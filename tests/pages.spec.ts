import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
	'/',
	'/features',
	'/apps',
	'/demo',
	'/install',
	'/docs',
	'/plugins',
	'/privacy',
	'/support',
	'/about',
	'/help/reaching-bookcore-from-outside',
	'/docs/admin',
	'/docs/admin/libraries',
	'/docs/admin/types',
	'/docs/admin/arrange',
	'/docs/admin/duplicates',
	'/docs/admin/details-reviews',
	'/docs/admin/panel-reports',
	'/docs/admin/changes',
	'/docs/admin/users',
	'/docs/admin/reading-defaults',
	'/docs/admin/import',
	'/docs/admin/details-sources',
	'/docs/admin/plugins',
	'/docs/admin/models',
	'/docs/admin/settings',
	'/docs/admin/status',
	'/docs/admin/doctor',
	'/docs/admin/backups',
	'/docs/start',
	'/docs/faq',
	...[
		'add-library',
		'scan',
		'add-user',
		'groups',
		'roles',
		'library-access',
		'reset-password',
		'edit-details',
		'look-up-details',
		'arrange-series',
		'duplicates',
		'remove-title',
		'undo-change',
		'read',
		'read-kinds',
		'highlights',
		'reading-settings',
		'collections',
		'hide-title',
		'keep-private',
		'phone',
		'opds',
		'kobo',
		'kobo-restore',
		'away-from-home',
		'tailscale-sign-in',
		'backups',
		'update',
		'plugins',
		'doctor'
	].map((name) => `/docs/how-to/${name}`)
];
const sizes = { wide: { width: 1280, height: 900 }, phone: { width: 375, height: 812 }, narrow: { width: 320, height: 640 } };

for (const [size, viewport] of Object.entries(sizes)) {
	for (const path of pages) {
		test(`${path} at ${size} width`, async ({ page, request, baseURL }) => {
			const outside: string[] = [];
			page.on('request', (asked) => {
				if (!asked.url().startsWith(baseURL!)) outside.push(asked.url());
			});
			const missing: string[] = [];
			page.on('response', (answer) => {
				if (!answer.ok()) missing.push(`${answer.status()} ${answer.url()}`);
			});
			await page.setViewportSize(viewport);
			const answer = await page.goto(path, { waitUntil: 'networkidle' });
			expect(answer?.status()).toBe(200);
			await expect(page.locator('meta[name="darkreader-lock"]')).toHaveCount(1);
			await page.screenshot({ path: `test-results/shots/${size}${path.replaceAll('/', '_')}.png`, fullPage: true });

			const found = await new AxeBuilder({ page })
				.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
				.analyze();
			expect(found.violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html)])).toEqual([]);

			const names = await page.evaluate(() => {
				const body = document.body.cloneNode(true) as HTMLElement;
				for (const plain of body.querySelectorAll('code, pre, .name')) plain.remove();
				const colors = [...document.querySelectorAll('.name')].map((name) =>
					[name, name.firstElementChild!].map((part) => getComputedStyle(part).color).join(' ')
				);
				return { uncolored: /\bBookCore\b/.test(body.textContent!), colors: [...new Set(colors)] };
			});
			expect(names).toEqual({ uncolored: false, colors: ['rgb(255, 255, 255) rgb(255, 127, 0)'] });

			expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
			expect(await page.locator('script').count()).toBe(0);
			expect(outside).toEqual([]);
			expect(missing).toEqual([]);

			const links = await page
				.locator('a[href]')
				.evaluateAll((all) => all.map((link) => link.getAttribute('href')!));
			for (const link of new Set(links)) {
				if (link.startsWith('#')) await expect(page.locator(link)).toHaveCount(1);
				else if (link.startsWith('/')) expect((await request.get(link)).status(), link).toBe(200);
			}
		});
	}
}

for (const path of pages) {
	test(`${path} with text at 200%`, async ({ page }) => {
		await page.setViewportSize(sizes.phone);
		await page.goto(path);
		await page.addStyleTag({ content: 'html { font-size: 200% }' });
		await page.screenshot({ path: `test-results/shots/large${path.replaceAll('/', '_')}.png`, fullPage: true });
		expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
	});
}

test('no page has inline styles: every style is in the site’s stylesheets', async ({ request }) => {
	for (const path of pages) expect(await (await request.get(path)).text(), path).not.toMatch(/<style[\s>]|\sstyle=/);
});

test('BookCore’s name keeps the spaces around it, also in flex and grid boxes', async ({ page }) => {
	for (const path of pages) {
		await page.goto(path);
		const joined = await page.evaluate(() =>
			[...document.querySelectorAll('.name')]
				.filter((name) => /flex|grid/.test(getComputedStyle(name.parentElement!).display))
				.filter((name) => /\s$/.test(name.previousSibling?.textContent ?? '') || /^\s/.test(name.nextSibling?.textContent ?? ''))
				.map((name) => name.parentElement!.textContent!.trim())
		);
		expect(joined, path).toEqual([]);
	}
});

test('a guide’s picture opens at full size, and closes with Escape back to where it was', async ({ page }) => {
	await page.setViewportSize(sizes.wide);
	await page.goto('/docs/admin/libraries');
	const open = page.locator('figure.shot button.open').first();
	const shown = page.locator('figure.shot dialog').first();
	await open.click();
	await expect(shown).toBeVisible();
	await expect(shown.locator('img')).toHaveJSProperty('complete', true);
	await expect(shown.getByRole('button', { name: 'Close' })).toBeFocused();
	await page.keyboard.press('Escape');
	await expect(shown).toBeHidden();
	await expect(open).toBeFocused();
	await open.press('Enter');
	await expect(shown).toBeVisible();
	await shown.getByRole('button', { name: 'Close' }).press('Enter');
	await expect(shown).toBeHidden();
});

test('the docs’ contents mark the page being read, link to its headings, and fold above the text on a narrow screen', async ({ page, request }) => {
	for (const [path, current, shown] of [
		['/docs', 'All Guides', 'Doctor'],
		['/docs/admin', 'Admin Home', 'Doctor'],
		['/docs/admin/types', 'Types', 'Doctor'],
		['/docs/how-to/kobo', 'Sync a Kobo', 'Connect a Reading App'],
		['/docs/start', 'Quick Start', 'Questions']
	] as const) {
		const served = await (await request.get(path)).text();
		expect(served, path).not.toContain('<script');

		await page.setViewportSize(sizes.wide);
		await page.goto(path);
		const contents = page.getByRole('navigation', { name: 'Documentation' });
		await expect(contents).toHaveCount(1);
		const summary = contents.locator('.all > summary');
		await expect(summary).toHaveText('Contents');
		await expect(summary).toBeHidden();
		const marked = contents.locator('a[aria-current="page"]');
		await expect(marked).toHaveCount(1);
		await expect(marked).toHaveText(current);
		await expect(marked).toBeVisible();
		await expect(contents.getByRole('link', { name: shown, exact: true })).toBeVisible();

		const headings = await page.locator('main .guide :is(h2, h3)').evaluateAll((all) => all.map((one) => one.id));
		const linked = await contents
			.locator('a[href^="#"]')
			.evaluateAll((all) => all.map((link) => link.getAttribute('href')!.slice(1)));
		expect(linked).toEqual(headings);
		expect(new Set(headings).size).toBe(headings.length);
		for (const id of linked) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);

		await page.setViewportSize(sizes.phone);
		await expect(summary).toBeVisible();
		await expect(contents.locator('.all')).not.toHaveAttribute('open');
		await expect(marked).toBeHidden();
		const box = await contents.boundingBox();
		const text = await page.locator('main .sections').boundingBox();
		expect(box!.y).toBeLessThan(text!.y);
		await summary.click();
		await expect(marked).toBeVisible();
	}

	await page.setViewportSize(sizes.wide);
	await page.goto('/docs/admin/types');
	const words = page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Words', exact: true });
	await expect(words).toHaveAttribute('href', '#words');
	await words.click();
	await expect(page).toHaveURL(/#words$/);
	await expect(page.locator('#words')).toBeInViewport();
});
