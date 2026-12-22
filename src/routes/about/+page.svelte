<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Pending from '#lib/components/Pending.svelte';
	import Section from '#lib/components/Section.svelte';
</script>

<Page title={m.about_title()} description={m.about_description()}>
	<Section
		heading={m.about_who_h()}
	>
		<Pending text={m.about_who_pending()} />
	</Section>
	<Section
		heading={m.about_why_h()}
		text={[m.about_why_1(), m.about_why_2()]}
	/>
	<Section
		heading={m.about_paid_h()}
		text={[m.about_paid()]}
	/>
	<Section
		heading={m.about_ai_h()}
		text={[m.about_ai_1(), m.about_ai_2(), m.about_ai_3(), m.about_ai_4(), m.about_ai_5()]}
	/>
	<Section
		heading={m.about_licenses_h()}
		items={[m.about_licenses_1(), m.about_licenses_2()]}
	/>
	<Section
		heading={m.about_built_h()}
		text={[m.about_built()]}
	/>
</Page>
