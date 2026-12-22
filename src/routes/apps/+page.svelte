<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Pending from '#lib/components/Pending.svelte';
	import Phones from '#lib/components/Phones.svelte';
	import Section from '#lib/components/Section.svelte';
</script>

<Page title={m.apps_title()} description={m.apps_description()}>
	<Section
		heading={m.apps_ios_h()}
		text={[m.apps_ios()]}
		items={[m.apps_ios_1(), m.apps_ios_2(), m.apps_ios_3(), m.apps_ios_4(), m.apps_ios_5(), m.apps_ios_6(), m.apps_ios_7()]}
		after={[m.apps_ios_note()]}
		soon
	>
		<Phones />
	</Section>
	<Section
		heading={m.apps_android_h()}
		text={[m.apps_android()]}
		soon
	/>
	<Section
		heading={m.apps_cost_h()}
		text={[m.apps_cost()]}
	>
		<Pending text={m.apps_cost_pending()} />
	</Section>
	<Section
		heading={m.apps_other_h()}
		text={[m.apps_other()]}
	/>
</Page>
