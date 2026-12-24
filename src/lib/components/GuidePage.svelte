<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Guide from '#lib/components/Guide.svelte';
	import DocsContents from '#lib/components/DocsContents.svelte';
	import Planned from '#lib/components/Planned.svelte';
	import type { GuideData } from '#lib/docs/guides.ts';

	/** A guide with the docs' contents beside it, and links to the guides before and after it in its part */
	let { data, turn }: { data: GuideData; turn: string } = $props();
</script>

<Page title={data.guide.title} description={data.guide.description}>
	{#snippet side()}<DocsContents contents={data.contents} />{/snippet}
	<p class="up"><a href="/docs">{m.docs_back()}</a></p>
	<Guide html={data.guide.html} />
	{#if data.previous || data.next}
		<nav aria-label={turn} class="turn">
			{#if data.previous}
				<a href={data.previous.href} rel="prev"><span>{m.docs_previous()}</span> <span>{data.previous.title}</span></a>
			{/if}
			{#if data.next}
				<a href={data.next.href} rel="next" class="next"><span>{m.docs_next()}</span> <span>{data.next.title}</span></a>
			{/if}
		</nav>
	{/if}
	{#if data.guide.planned}<Planned />{/if}
</Page>

<style>
	.up {
		margin-top: -1.5rem;
	}
	/* On a wide screen the contents beside the text link to every guide */
	@media (width >= 60rem) {
		.up {
			display: none;
		}
	}
	.turn {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 1rem 2rem;
		max-width: 50rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}
	.turn a {
		display: grid;
		min-height: 2.75rem;
	}
	.turn span {
		font-size: 1rem;
		color: var(--soft);
	}
	.next {
		margin-left: auto;
		text-align: right;
	}
</style>
