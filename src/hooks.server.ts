import type { Handle } from '@sveltejs/kit/hooks';

/** Elements whose text keeps one color */
const PLAIN = new Set(['code', 'pre', 'script', 'style', 'svg']);
const NAME = '<span class="name">Book<span>Core</span></span>';

/** Puts BookCore's name in the logo's colors wherever the page's text has it. Tags and their attributes are left as they are. */
export function colorName(html: string): string {
	const start = html.search(/<body[\s>]/);
	if (start < 0) return html;
	let plain = 0;
	const body = html.slice(start).replace(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)(?:"[^"]*"|'[^']*'|[^"'>])*>|[^<]+/g, (part, end, tag) => {
		if (tag) {
			if (PLAIN.has(tag.toLowerCase()) && !part.endsWith('/>')) plain += end ? -1 : 1;
			return part;
		}
		return plain || part.startsWith('<') ? part : part.replace(/\bBookCore\b/g, NAME);
	});
	return html.slice(0, start) + body;
}

/** Asks search engines to leave the draft out */
function unlisted(html: string): string {
	return html.replace('<head>', '<head>\n\t\t<meta name="robots" content="noindex, nofollow" />');
}

export const handle: Handle = ({ event, resolve }) => {
	let page = '';
	return resolve(event, {
		transformPageChunk: ({ html, done }) => {
			page += html;
			if (!done) return '';
			return import.meta.env.VITE_DRAFT === 'on' ? unlisted(colorName(page)) : colorName(page);
		}
	});
};
