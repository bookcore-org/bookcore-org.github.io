import { error } from '@sveltejs/kit';
import { ADMIN_PAGES, guidePage } from '#lib/docs/guides.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

/** Every guide to an Admin page; Admin home's is at /docs/admin itself */
export const entries: EntryGenerator = () => ADMIN_PAGES.map((page) => ({ page: page === 'home' ? '' : page }));

export const load: PageServerLoad = ({ params }) => {
	const page = params.page ?? 'home';
	if (page === 'home' && params.page !== undefined) error(404);
	if (!ADMIN_PAGES.includes(page)) error(404);
	return guidePage(`admin/${page}`, ADMIN_PAGES.map((one) => `admin/${one}`));
};
