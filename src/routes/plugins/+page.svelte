<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Plugins from '#lib/components/Plugins.svelte';
	import Section from '#lib/components/Section.svelte';

	const p = (name: string, text: string) => ({ name, text });
	const included = [
		{
			name: m.plugins_group_files(),
			plugins: [
				p(m.plugins_with_books_h(), m.plugins_with_books()),
				p(m.plugins_with_comics_h(), m.plugins_with_comics()),
				p(m.plugins_with_cbr_h(), m.plugins_with_cbr()),
				p(m.plugins_with_markdown_h(), m.plugins_with_markdown()),
				p(m.plugins_with_games_h(), m.plugins_with_games())
			]
		},
		{
			name: m.plugins_group_reading(),
			plugins: [
				p(m.plugins_with_panels_h(), m.plugins_with_panels()),
				p(m.plugins_with_describe_h(), m.plugins_with_describe()),
				p(m.plugins_with_lineart_h(), m.plugins_with_lineart()),
				p(m.plugins_with_ocr_h(), m.plugins_with_ocr()),
				p(m.plugins_with_codes_h(), m.plugins_with_codes())
			]
		},
		{
			name: m.plugins_group_details(),
			plugins: [
				p(m.plugins_with_details_h(), m.plugins_with_details()),
				p(m.plugins_with_import_h(), m.plugins_with_import())
			]
		},
		{
			name: m.plugins_group_apps(),
			plugins: [p(m.plugins_with_opds_h(), m.plugins_with_opds()), p(m.plugins_with_kobo_h(), m.plugins_with_kobo())]
		}
	];
	const planned = [
		{ name: m.plugins_plan_catalog_h(), text: m.plugins_plan_catalog() },
		{ name: m.plugins_plan_sync_h(), text: m.plugins_plan_sync() },
		{ name: m.plugins_plan_export_h(), text: m.plugins_plan_export() },
		{ name: m.plugins_plan_notify_h(), text: m.plugins_plan_notify() }
	];
</script>

<Page title={m.plugins_title()} description={m.plugins_description()}>
	<Section heading={m.plugins_with_h()} text={[m.plugins_with()]}>
		<Plugins groups={included} />
	</Section>
	<Section heading={m.plugins_plan_h()} text={[m.plugins_plan()]}>
		<Plugins groups={[{ plugins: planned }]} />
	</Section>
	<Section
		heading={m.plugins_write_h()}
		text={[m.plugins_write(), m.plugins_write_can()]}
		items={[
			m.plugins_write_1(),
			m.plugins_write_2(),
			m.plugins_write_3(),
			m.plugins_write_4(),
			m.plugins_write_5()
		]}
		after={[m.plugins_write_how()]}
	/>
	<Section heading={m.plugins_trust_h()} text={[m.plugins_trust()]} />
</Page>
