<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Section from '#lib/components/Section.svelte';
</script>

<Page title={m.install_title()} description={m.install_description()} soon>
	<Section heading={m.install_try_h()} text={[m.install_try()]}>
		<div class="ways"><a class="other" href="/demo">{m.home_demo()}</a></div>
	</Section>
	<Section
		heading={m.install_need_h()}
		items={[m.install_need_1(), m.install_need_2(), m.install_need_3()]}
	/>
	<Section
		heading={m.install_how_h()}
		text={[m.install_how_1(), m.install_how_2()]}
	/>
	<Section
		heading={m.install_without_h()}
		text={[m.install_without()]}
	/>
	<Section
		heading={m.install_away_h()}
		text={[m.install_away()]}
	>
		<p><a href="/help/reaching-bookcore-from-outside">{m.reaching_title()}</a></p>
	</Section>
</Page>
