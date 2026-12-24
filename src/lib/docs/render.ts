import MarkdownIt from 'markdown-it';
import { m } from '#lib/paraglide/messages.js';
import shots from './shots.json';

/** A heading of a guide, by its id and words, with the headings under it */
export interface Heading {
	id: string;
	name: string;
	under: Heading[];
}

/** A guide made into HTML: its title, its opening sentence, its ## headings (each with its ### headings), its body, and whether it has parts marked DRAFT */
export interface Guide {
	title: string;
	description: string;
	sections: Heading[];
	html: string;
	planned: boolean;
}

/** The size each picture was taken at, by its name */
const sizes: Record<string, { width: number; height: number }> = shots;

/** The widths each picture is kept at */
const WIDTHS = [720, 1280, 2560];

const at = (name: string, width: number) => `/pictures/docs/${name}-${width}.webp`;

const escape = (text: string) =>
	text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** A heading's id: its words in lower case, joined by hyphens */
export const idOf = (text: string) =>
	text
		.toLowerCase()
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-|-$/g, '');

/**
 * A picture with its caption, which opens at its full size in a dialog when pressed, without JavaScript: the button
 * opens the dialog by its command. The caption also links to the full-size picture, for browsers without commands.
 */
function figure(name: string, alt: string, caption: string): string {
	const size = sizes[name];
	if (!size) {
		// The draft marks a picture still to be taken; the finished site refuses to be built without it
		if (import.meta.env.VITE_DRAFT !== 'on') throw new Error(`Not ready to publish. No picture named ${name}`);
		return `<p class="pending">${escape(caption)}: ${escape(alt)}</p>`;
	}
	const id = `shot-${name}`;
	const srcset = WIDTHS.map((width) => `${at(name, width)} ${width}w`).join(', ');
	const height = Math.round((size.height * 1280) / size.width);
	return `<figure class="shot">
<button type="button" class="open" commandfor="${id}" command="show-modal"><img src="${at(name, 1280)}" srcset="${srcset}" sizes="(width >= 72rem) 50rem, (width >= 60rem) calc(100vw - 22rem), 92vw" alt="${escape(alt)}" width="1280" height="${height}" loading="lazy" decoding="async" /><span class="larger">${escape(m.docs_shot_larger())}</span></button>
<figcaption>${escape(caption)} <a href="${at(name, 2560)}">${escape(m.docs_shot_full())}</a></figcaption>
<dialog id="${id}" closedby="any" aria-labelledby="${id}-title">
<div class="bar"><p id="${id}-title">${escape(caption)}</p><button type="button" commandfor="${id}" command="close" autofocus>${escape(m.docs_shot_close())}</button></div>
<img src="${at(name, 2560)}" alt="${escape(alt)}" width="${size.width}" height="${size.height}" loading="lazy" decoding="async" />
</dialog>
</figure>`;
}

/** The start and end of a part BookCore doesn't have yet, each on a line of its own: ::: draft, then ::: */
const DRAFT_START = /^::: draft$/gm;
const DRAFT_END = /^:::$/gm;

/** A part BookCore doesn't have yet: marked DRAFT across it and Draft: at its start, with a * linking to the note at the end of the page */
const draftStart = () =>
	`<div class="draft"><a class="planned-ref" href="#planned" aria-label="${escape(m.planned_ref())}">*</a><p class="draft-tag">${escape(m.draft_tag())}</p>`;

/** A picture on a line of its own: ![What it shows](name "Caption") */
const PICTURE = /^!\[([^\]]+)\]\(([a-z0-9-]+) "([^"]+)"\)$/gm;

/**
 * A guide in Markdown made into HTML. Its first line is its title (# Title), the paragraph after it its opening
 * sentence; each ## heading is a section, and each ### heading a part of the section above it, with an id made from its words.
 */
export function render(text: string): Guide {
	const [, title, description, body = ''] = /^# (.+)\n\n(.+?)\n(?:\n([\s\S]*))?$/.exec(text) ?? [];
	if (!title) throw new Error('A guide starts with its # title and a paragraph');

	const pictures: string[] = [];
	const marked = body.replace(PICTURE, (_, alt: string, name: string, caption: string) => {
		pictures.push(figure(name, alt, caption));
		return `PICTURE${pictures.length - 1}`;
	});

	if ((marked.match(DRAFT_START)?.length ?? 0) !== (marked.match(DRAFT_END)?.length ?? 0))
		throw new Error(`Each ::: draft in “${title}” is closed with :::`);
	const drafted = marked.replace(DRAFT_START, '\nDRAFTSTART\n').replace(DRAFT_END, '\nDRAFTEND\n');

	const sections: Guide['sections'] = [];
	const used = new Set<string>();
	const md = new MarkdownIt({ html: false, typographer: true });
	md.renderer.rules.heading_open = (tokens: { tag: string; attrSet(name: string, value: string): void }[], index: number, options: unknown, env: unknown, self: { renderToken(tokens: unknown, index: number, options: unknown): string }) => {
		const token = tokens[index];
		const words = (tokens[index + 1] as unknown as { content: string }).content;
		let id = idOf(words);
		for (let count = 2; used.has(id); count++) id = `${idOf(words)}-${count}`;
		used.add(id);
		token.attrSet('id', id);
		if (token.tag === 'h2') sections.push({ id, name: words, under: [] });
		if (token.tag === 'h3') sections.at(-1)?.under.push({ id, name: words, under: [] });
		return self.renderToken(tokens, index, options);
	};
	const html = md
		.render(drafted)
		.replace(/<p>PICTURE(\d+)<\/p>/g, (_: string, index: string) => pictures[Number(index)])
		.replaceAll('<p>DRAFTSTART</p>', draftStart())
		.replaceAll('<p>DRAFTEND</p>', '</div>');
	return { title, description, sections, html, planned: marked.match(DRAFT_START) !== null };
}
