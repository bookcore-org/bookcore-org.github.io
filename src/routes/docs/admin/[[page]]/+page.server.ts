import { error } from '@sveltejs/kit';
import { ADMIN_PAGES, addressOf, contentsOf, guide } from '#lib/docs/guides.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

/** Every guide to an Admin page; Admin home's is at /docs/admin itself */
export const entries: EntryGenerator = () => ADMIN_PAGES.map((page) => ({ page: page === 'home' ? '' : page }));

export const load: PageServerLoad = ({ params }) => {
	const page = params.page ?? 'home';
	if (page === 'home' && params.page !== undefined) error(404);
	if (!ADMIN_PAGES.includes(page)) error(404);
	const at = ADMIN_PAGES.indexOf(page);
	const neighbor = (page: string | undefined) => (page ? { href: addressOf(page), title: guide(page).title } : null);
	return {
		guide: guide(page),
		contents: contentsOf(page),
		previous: neighbor(ADMIN_PAGES[at - 1]),
		next: neighbor(ADMIN_PAGES[at + 1])
	};
};
