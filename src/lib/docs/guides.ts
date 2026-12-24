import { m } from '#lib/paraglide/messages.js';
import { baseLocale, getLocale } from '#lib/paraglide/runtime.js';
import { render, type Guide, type Heading } from './render.ts';

/** The guides to BookCore's Admin pages, by language and name */
const texts = import.meta.glob('./*/admin/*.md', { query: '?raw', import: 'default', eager: true }) as Record<
	string,
	string
>;

/** A group of Admin, as BookCore's Admin menu has it, with the names of its pages' guides in the menu's order */
export interface AdminGroup {
	name: string;
	note: string;
	pages: string[];
}

/** Admin's groups and pages, in the order of BookCore's Admin menu */
export const ADMIN_GROUPS: AdminGroup[] = [
	{ name: m.docs_group_library(), note: m.docs_group_library_note(), pages: ['libraries', 'types', 'arrange', 'duplicates', 'details-reviews', 'panel-reports', 'changes'] },
	{ name: m.docs_group_people(), note: m.docs_group_people_note(), pages: ['users', 'reading-defaults'] },
	{ name: m.docs_group_connections(), note: m.docs_group_connections_note(), pages: ['import', 'details-sources'] },
	{ name: m.docs_group_extensions(), note: m.docs_group_extensions_note(), pages: ['plugins', 'models'] },
	{ name: m.docs_group_server(), note: m.docs_group_server_note(), pages: ['settings', 'status', 'doctor', 'backups'] }
];

/** Every guide's name, Admin home first, then in the menu's order */
export const ADMIN_PAGES = ['home', ...ADMIN_GROUPS.flatMap((group) => group.pages)];

/** A guide's address on the site */
export const addressOf = (page: string) => (page === 'home' ? '/docs/admin' : `/docs/admin/${page}`);

/** A guide, in the person's language where it has been translated, else in English */
export function guide(page: string): Guide {
	const text = texts[`./${getLocale()}/admin/${page}.md`] ?? texts[`./${baseLocale}/admin/${page}.md`];
	if (text === undefined) throw new Error(`No guide named ${page}`);
	return render(text);
}

/** A guide in the docs' contents: its address, its title, and, for the guide being read, its headings */
export interface Entry {
	href: string;
	title: string;
	current: boolean;
	headings: Heading[];
}

/** The docs' contents: the overview, Admin home's guide, and the other guides in the Admin menu's groups */
export interface Contents {
	overview: Entry;
	home: Entry;
	groups: { name: string; entries: Entry[] }[];
}

/** The docs' contents, with the page being read marked: the overview (null) or a guide by its name */
export function contentsOf(current: string | null): Contents {
	const entry = (page: string): Entry => {
		const { title, sections } = guide(page);
		const here = page === current;
		return { href: addressOf(page), title, current: here, headings: here ? sections : [] };
	};
	return {
		overview: { href: '/docs', title: m.docs_back(), current: current === null, headings: [] },
		home: entry('home'),
		groups: ADMIN_GROUPS.map(({ name, pages }) => ({ name, entries: pages.map(entry) }))
	};
}
