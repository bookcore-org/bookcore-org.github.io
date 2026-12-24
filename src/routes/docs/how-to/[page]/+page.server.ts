import { error } from '@sveltejs/kit';
import { HOW_TO_PAGES, guidePage } from '#lib/docs/guides.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

/** Every step-by-step guide */
export const entries: EntryGenerator = () => HOW_TO_PAGES.map((page) => ({ page }));

export const load: PageServerLoad = ({ params }) => {
	if (!HOW_TO_PAGES.includes(params.page)) error(404);
	return guidePage(`how-to/${params.page}`, HOW_TO_PAGES.map((one) => `how-to/${one}`));
};
