<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Plugins from '#lib/components/Plugins.svelte';
	import Section from '#lib/components/Section.svelte';

	const included = [
		{ name: m.plugins_with_books_h(), text: m.plugins_with_books() },
		{ name: m.plugins_with_comics_h(), text: m.plugins_with_comics() },
		{ name: m.plugins_with_cbr_h(), text: m.plugins_with_cbr() },
		{ name: m.plugins_with_panels_h(), text: m.plugins_with_panels() },
		{ name: m.plugins_with_games_h(), text: m.plugins_with_games() },
		{ name: m.plugins_with_details_h(), text: m.plugins_with_details() },
		{ name: m.plugins_with_describe_h(), text: m.plugins_with_describe() }
	];
	const planned = [
		{ name: m.plugins_plan_import_h(), text: m.plugins_plan_import() },
		{ name: m.plugins_plan_catalog_h(), text: m.plugins_plan_catalog() },
		{ name: m.plugins_plan_markdown_h(), text: m.plugins_plan_markdown() },
		{ name: m.plugins_plan_sync_h(), text: m.plugins_plan_sync() },
		{ name: m.plugins_plan_export_h(), text: m.plugins_plan_export() },
		{ name: m.plugins_plan_notify_h(), text: m.plugins_plan_notify() }
	];
</script>

<Page title={m.plugins_title()} description={m.plugins_description()}>
	<Section heading={m.plugins_with_h()} text={[m.plugins_with()]}>
		<Plugins plugins={included} />
	</Section>
	<Section heading={m.plugins_plan_h()} text={[m.plugins_plan()]}>
		<Plugins plugins={planned} />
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
