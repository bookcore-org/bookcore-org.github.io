<script lang="ts">
	import Planned from '#lib/components/Planned.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Section from '#lib/components/Section.svelte';

	const sections = [
		{ id: 'books', name: m.f_books_h() },
		{ id: 'comics', name: m.f_comics_h() },
		{ id: 'magazines', name: m.f_mags_h() },
		{ id: 'game-rules', name: m.f_games_h() },
		{ id: 'reading', name: m.f_reading_h() },
		{ id: 'library', name: m.f_library_h() },
		{ id: 'moving', name: m.f_move_h() },
		{ id: 'administrators', name: m.f_admin_h() },
		{ id: 'everyone', name: m.f_everyone_h() }
	];
</script>

<Page title={m.features_title()} description={m.features_description()} {sections}>
	<Section
		id="books"
		heading={m.f_books_h()}
		items={[m.f_books_1(), m.f_books_2(), m.f_books_3(), m.f_books_4(), m.f_books_5(), m.f_books_6(), m.f_books_7(), m.f_books_8()]}
	/>
	<Section
		id="comics"
		heading={m.f_comics_h()}
		items={[m.f_comics_1(), m.f_comics_2(), m.f_comics_3(), m.f_comics_4(), m.f_comics_5(), m.f_comics_6()]}
	/>
	<Section
		id="magazines"
		heading={m.f_mags_h()}
		items={[m.f_mags_1(), m.f_mags_2(), m.f_mags_3(), m.f_mags_4()]}
	/>
	<Section
		id="game-rules"
		heading={m.f_games_h()}
		items={[m.f_games_1(), m.f_games_2(), m.f_games_3(), m.f_games_4()]}
	/>
	<Section
		id="reading"
		heading={m.f_reading_h()}
		items={[m.f_reading_1(), m.f_reading_2(), m.f_reading_3(), m.f_reading_4(), m.f_reading_5(), m.f_reading_6(), m.f_reading_7()]}
	/>
	<Section
		id="library"
		heading={m.f_library_h()}
		items={[m.f_library_1(), m.f_library_2(), m.f_library_3(), { text: m.f_library_share(), draft: true }, m.f_library_4(), m.f_library_roles(), { text: m.f_library_access(), draft: true }, { text: m.f_library_private(), draft: true }, m.f_library_5(), m.f_library_6(), m.f_library_7(), m.f_library_8(), m.f_library_9()]}
	/>
	<Section
		id="moving"
		heading={m.f_move_h()}
		text={[m.f_move()]}
	/>
	<Section
		id="administrators"
		heading={m.f_admin_h()}
		items={[m.f_admin_1(), m.f_admin_2(), m.f_admin_3(), m.f_admin_4(), m.f_admin_5(), m.f_admin_6(), m.f_admin_7(), m.f_admin_8(), m.f_admin_9()]}
	/>
	<Section
		id="everyone"
		heading={m.f_everyone_h()}
		items={[m.f_everyone_1(), m.f_everyone_2(), m.f_everyone_3(), m.f_everyone_4()]}
	/>
	<Planned />
</Page>
