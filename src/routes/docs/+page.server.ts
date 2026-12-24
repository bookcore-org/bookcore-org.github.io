import { ADMIN_GROUPS, HOW_TO_GROUPS, contentsOf, toldOf, type Group } from '#lib/docs/guides.ts';

/** Every guide by its title and opening sentence: Quick Start, the how-to guides and the Admin guides in their groups, and the questions */
export const load = () => {
	const grouped = (shelf: string, groups: Group[]) =>
		groups.map(({ name, note, pages }) => ({ name, note, pages: pages.map((page) => toldOf(`${shelf}/${page}`)) }));
	return {
		contents: contentsOf(null),
		start: toldOf('start'),
		faq: toldOf('faq'),
		home: toldOf('admin/home'),
		howTo: grouped('how-to', HOW_TO_GROUPS),
		groups: grouped('admin', ADMIN_GROUPS)
	};
};
