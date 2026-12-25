<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Section from '#lib/components/Section.svelte';
</script>

<Page title={m.demo_title()} description={m.demo_description()}>
	<Section heading={m.demo_open_h()} text={[m.demo_open()]}>
		<div class="ways">
			<a class="main" href="https://demo.bookcore.org" target="_blank" rel="noopener">{m.demo_open_link()}<span class="unseen">{m.opens_new_tab()}</span></a>
		</div>
		<p><a href="/docs/how-to/read">{m.demo_read_guides()}</a></p>
	</Section>
	<Section
		heading={m.demo_expect_h()}
		items={[m.demo_expect_1(), m.demo_expect_2(), m.demo_expect_3(), m.demo_expect_4()]}
	/>
</Page>
