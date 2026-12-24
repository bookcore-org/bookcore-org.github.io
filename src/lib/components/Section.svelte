<script lang="ts">
	import type { Snippet } from 'svelte';
	import { m } from '#lib/paraglide/messages.js';
	import PlannedMark from './PlannedMark.svelte';
	import Soon from './Soon.svelte';

	let {
		id,
		heading,
		text = [],
		items = [],
		after = [],
		soon = false,
		children
	}: {
		id?: string;
		heading: string;
		text?: string[];
		items?: (string | { text: string; draft: true })[];
		after?: string[];
		soon?: boolean;
		children?: Snippet;
	} = $props();
</script>

<section {id}>
	<div class="heading">
		<h2>{heading}</h2>
		{#if soon}<Soon />{/if}
	</div>
	{#each text as line (line)}<p>{line}</p>{/each}
	{#if items.length}
		<ul>
			{#each items as item (item)}
				{#if typeof item === 'string'}<li>{item}</li>
				{:else}<li class="draft line"><span class="draft-tag">{m.draft_tag()}</span> {item.text}<PlannedMark /></li>{/if}
			{/each}
		</ul>
	{/if}
	{#each after as line (line)}<p>{line}</p>{/each}
	{@render children?.()}
</section>

<style>
	section {
		display: grid;
		gap: 0.75rem;
		justify-items: start;
	}
	.heading {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
	}
	p,
	ul {
		max-width: 38rem;
	}
	ul {
		display: grid;
		gap: 0.4rem;
		padding-left: 1.2rem;
	}
	li::marker {
		color: var(--accent);
	}
</style>
