<script lang="ts">
	import type { Snippet } from 'svelte';
	import { m } from '#lib/paraglide/messages.js';
	import Soon from './Soon.svelte';

	/**
	 * A page's title, its opening sentence and its sections, with links to them at the side when there are many; or,
	 * given `side`, that at the side instead, above the text on a narrow screen
	 */
	let {
		title,
		description,
		soon = false,
		sections = [],
		side,
		children
	}: {
		title: string;
		description: string;
		soon?: boolean;
		sections?: { id: string; name: string }[];
		side?: Snippet;
		children?: Snippet;
	} = $props();
</script>

<svelte:head>
	<title>{m.title_with_site({ title })}</title>
	<meta name="description" content={description} />
</svelte:head>

<div class="inner">
	<div class="opening">
		<div class="title">
			<h1>{title}</h1>
			{#if soon}<Soon />{/if}
		</div>
		<p>{description}</p>
	</div>
	<div class={{ 'with-rail': sections.length > 0 && !side, 'with-side': side }}>
		{#if side}
			{@render side()}
		{:else if sections.length}
			<nav aria-label={m.nav_on_page()}>
				<ul>
					{#each sections as { id, name } (id)}
						<li><a href="#{id}"><span>{name}</span></a></li>
					{/each}
				</ul>
			</nav>
		{/if}
		<div class="sections">{@render children?.()}</div>
	</div>
</div>

<style>
	.opening {
		padding-block: clamp(2.5rem, 6vw, 4rem) 2.5rem;
	}
	.title {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.25rem;
	}
	.opening p {
		max-width: 38rem;
		margin-top: 0.9rem;
		font-size: 1.3rem;
		line-height: 1.45;
		color: var(--text);
	}
	.sections {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 2.75rem;
		min-width: 0;
	}
	nav ul {
		padding: 0.5rem 0;
		list-style: none;
		background: var(--rail);
	}
	nav a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		padding: 0.25rem 1.25rem;
		color: var(--text);
		text-decoration: none;
	}
	nav a:hover {
		background: var(--bar);
		color: #fff;
	}
	.with-side {
		display: grid;
		gap: 2.5rem;
	}
	@media (width >= 60rem) {
		.with-side {
			grid-template-columns: 14rem minmax(0, 1fr);
			gap: 3.5rem;
			align-items: start;
		}
	}
	@media (width < 52rem) {
		.with-rail nav {
			display: none;
		}
	}
	@media (width >= 52rem) {
		.with-rail {
			display: grid;
			grid-template-columns: 14rem minmax(0, 1fr);
			gap: 3.5rem;
			align-items: start;
		}
		.with-rail nav {
			position: sticky;
			top: calc(var(--header) + 1.5rem);
		}
	}
</style>
