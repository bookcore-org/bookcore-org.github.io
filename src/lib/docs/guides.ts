import { m } from '#lib/paraglide/messages.js';
import { baseLocale, getLocale } from '#lib/paraglide/runtime.js';
import { render, type Guide, type Heading } from './render.ts';

/** The guides, by language and name: `admin/users`, `how-to/add-user`, `start`, `faq` */
const texts = import.meta.glob(['./*/*.md', './*/*/*.md'], { query: '?raw', import: 'default', eager: true }) as Record<
	string,
	string
>;

/** A group of guides, with what the group is about and the names of its guides in order */
export interface Group {
	name: string;
	note: string;
	pages: string[];
}

/** Admin's groups and pages, in the order of BookCore's Admin menu */
export const ADMIN_GROUPS: Group[] = [
	{ name: m.docs_group_library(), note: m.docs_group_library_note(), pages: ['libraries', 'types', 'arrange', 'duplicates', 'details-reviews', 'panel-reports', 'changes'] },
	{ name: m.docs_group_people(), note: m.docs_group_people_note(), pages: ['users', 'reading-defaults'] },
	{ name: m.docs_group_connections(), note: m.docs_group_connections_note(), pages: ['import', 'details-sources'] },
	{ name: m.docs_group_extensions(), note: m.docs_group_extensions_note(), pages: ['plugins', 'models'] },
	{ name: m.docs_group_server(), note: m.docs_group_server_note(), pages: ['settings', 'status', 'doctor', 'backups'] }
];

/** The step-by-step guides, one task each, in groups */
export const HOW_TO_GROUPS: Group[] = [
	{ name: m.docs_howto_setup(), note: m.docs_howto_setup_note(), pages: ['add-library', 'scan', 'add-user', 'groups', 'roles', 'library-access', 'reset-password'] },
	{ name: m.docs_howto_titles(), note: m.docs_howto_titles_note(), pages: ['edit-details', 'look-up-details', 'arrange-series', 'duplicates', 'remove-title', 'undo-change'] },
	{ name: m.docs_howto_reading(), note: m.docs_howto_reading_note(), pages: ['read', 'read-kinds', 'highlights', 'reading-settings', 'collections', 'hide-title', 'keep-private'] },
	{ name: m.docs_howto_apps(), note: m.docs_howto_apps_note(), pages: ['phone', 'opds', 'kobo', 'kobo-restore', 'away-from-home', 'tailscale-sign-in'] },
	{ name: m.docs_howto_server(), note: m.docs_howto_server_note(), pages: ['backups', 'update', 'plugins', 'doctor'] }
];

/** Every Admin guide's name, Admin home first, then in the menu's order */
export const ADMIN_PAGES = ['home', ...ADMIN_GROUPS.flatMap((group) => group.pages)];

/** Every step-by-step guide's name, in order */
export const HOW_TO_PAGES = HOW_TO_GROUPS.flatMap((group) => group.pages);

/** A guide's address on the site, by its name: `admin/home` is Admin's own page */
export const addressOf = (name: string) => (name === 'admin/home' ? '/docs/admin' : `/docs/${name}`);

/** A guide, in the person's language where it has been translated, else in English */
export function guide(name: string): Guide {
	const text = texts[`./${getLocale()}/${name}.md`] ?? texts[`./${baseLocale}/${name}.md`];
	if (text === undefined) throw new Error(`No guide named ${name}`);
	return render(text);
}

/** A guide by its address, title and opening sentence, as the docs' overview lists it */
export function toldOf(name: string) {
	const { title, description } = guide(name);
	return { href: addressOf(name), title, description };
}

/** A guide in the docs' contents: its address, its title, and, for the guide being read, its headings */
export interface Entry {
	href: string;
	title: string;
	current: boolean;
	headings: Heading[];
}

/** A part of the docs' contents, which folds: its name, whether it is open, a guide that leads it, and its groups */
export interface Part {
	name: string;
	open: boolean;
	lead: Entry | null;
	groups: { name: string; entries: Entry[] }[];
}

/** The docs' contents: the overview, Quick Start, the how-to guides, the questions, and the Admin guides */
export interface Contents {
	overview: Entry;
	start: Entry;
	howTo: Part;
	faq: Entry;
	admin: Part;
}

/** The docs' contents, with the page being read marked: the overview (null) or a guide by its name */
export function contentsOf(current: string | null): Contents {
	const entry = (name: string): Entry => {
		const { title, sections } = guide(name);
		const here = name === current;
		return { href: addressOf(name), title, current: here, headings: here ? sections : [] };
	};
	const part = (shelf: string, name: string, groups: Group[], lead: string | null): Part => ({
		name,
		open: current === null || current.startsWith(`${shelf}/`),
		lead: lead ? entry(`${shelf}/${lead}`) : null,
		groups: groups.map((group) => ({ name: group.name, entries: group.pages.map((page) => entry(`${shelf}/${page}`)) }))
	});
	return {
		overview: { href: '/docs', title: m.docs_back(), current: current === null, headings: [] },
		start: entry('start'),
		howTo: part('how-to', m.docs_howto_h(), HOW_TO_GROUPS, null),
		faq: entry('faq'),
		admin: part('admin', m.docs_admin_h(), ADMIN_GROUPS, 'home')
	};
}

/** The guides before and after one in a list of names, by address and title */
export function neighborsOf(name: string, names: string[]) {
	const at = names.indexOf(name);
	const neighbor = (other: string | undefined) => (other ? { href: addressOf(other), title: guide(other).title } : null);
	return { previous: neighbor(names[at - 1]), next: neighbor(names[at + 1]) };
}

/** What a guide's page is given: the guide, the docs' contents, and the guides before and after it */
export interface GuideData {
	guide: Guide;
	contents: Contents;
	previous: { href: string; title: string } | null;
	next: { href: string; title: string } | null;
}

/** A guide's page, by its name, with its neighbors among the names given */
export function guidePage(name: string, names: string[] = []): GuideData {
	return { guide: guide(name), contents: contentsOf(name), ...(names.length ? neighborsOf(name, names) : { previous: null, next: null }) };
}
