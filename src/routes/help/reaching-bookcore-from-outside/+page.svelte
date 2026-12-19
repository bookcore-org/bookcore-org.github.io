<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';

	let { data } = $props();
</script>

<Page title={m.reaching_title()} description={m.reaching_description()}>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- BookCore's own README, made into HTML by the build -->
	<div class="guide">{@html data.html}</div>
</Page>

<style>
	.guide {
		max-width: 38rem;
	}
	.guide :global(:is(p, ul, pre) + :is(p, ul, pre)) {
		margin-top: 1rem;
	}
	.guide :global(ul) {
		padding-left: 1.2rem;
	}
	.guide :global(li + li) {
		margin-top: 1rem;
	}
	.guide :global(li > pre),
	.guide :global(li > p + p) {
		margin-top: 0.75rem;
	}
	.guide :global(pre) {
		white-space: pre-wrap;
		margin-bottom: 0;
		padding: 0.9rem 1.1rem;
		background: var(--bar);
	}
	.guide :global(code) {
		font-size: 0.92em;
		overflow-wrap: anywhere;
	}
</style>
