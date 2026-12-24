import { ADMIN_GROUPS, addressOf, contentsOf, guide } from '#lib/docs/guides.ts';

/** Each Admin page's guide by its title and opening sentence, in the groups of BookCore's Admin menu */
export const load = () => {
	const told = (page: string) => {
		const { title, description } = guide(page);
		return { href: addressOf(page), title, description };
	};
	return {
		contents: contentsOf(null),
		home: told('home'),
		groups: ADMIN_GROUPS.map(({ name, note, pages }) => ({ name, note, pages: pages.map(told) }))
	};
};
