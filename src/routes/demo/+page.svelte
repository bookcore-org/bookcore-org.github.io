<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Section from '#lib/components/Section.svelte';
</script>

<Page title={m.demo_title()} description={m.demo_description()} soon>
	<Section
		heading={m.demo_expect_h()}
		items={[m.demo_expect_1(), m.demo_expect_2(), m.demo_expect_3()]}
	/>
</Page>
