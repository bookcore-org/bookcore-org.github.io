<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import type { Contents, Entry } from '#lib/docs/guides.ts';

	/**
	 * The docs' contents, beside every docs page: the overview and each guide in the Admin menu's groups, with the
	 * page being read marked and its headings listed under it. On a narrow screen it is folded above the text under
	 * Contents; on a wide one it is always open, in a column that stays in view.
	 */
	let { contents }: { contents: Contents } = $props();
</script>

{#snippet link(entry: Entry)}
	<a href={entry.href} aria-current={entry.current ? 'page' : undefined}>{entry.title}</a>
	{#if entry.headings.length}
		<ul class="headings">
			{#each entry.headings as heading (heading.id)}
				<li>
					<a href="#{heading.id}">{heading.name}</a>
					{#if heading.under.length}
						<ul>
							{#each heading.under as part (part.id)}
								<li><a href="#{part.id}">{part.name}</a></li>
							{/each}
						</ul>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
{/snippet}

<!-- On a wide screen the contents scroll by themselves when longer than the window, so they take focus to be scrolled by keyboard -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<nav aria-label={m.docs_contents_name()} class="contents" tabindex="0">
	<details>
		<summary>{m.docs_contents()}</summary>
		<ul class="guides">
			<li>{@render link(contents.overview)}</li>
			<li>{@render link(contents.home)}</li>
			{#each contents.groups as group (group.name)}
				<li class="group">
					<span class="group-name">{group.name}</span>
					<ul>
						{#each group.entries as entry (entry.href)}
							<li>{@render link(entry)}</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ul>
	</details>
</nav>

<style>
	.contents {
		background: var(--rail);
		font-size: 1rem;
		line-height: 1.35;
	}
	summary {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		padding: 0.25rem 1.25rem;
		font-weight: 600;
		color: #fff;
		cursor: pointer;
	}
	summary:hover {
		background: var(--bar);
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary::before {
		content: '';
		width: 0;
		height: 0;
		margin-right: 0.75rem;
		border-block: 0.35rem solid transparent;
		border-left: 0.5rem solid currentColor;
		transition: rotate 0.15s;
	}
	details[open] > summary::before {
		rotate: 90deg;
	}
	@media (prefers-reduced-motion: reduce) {
		summary::before {
			transition: none;
		}
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.guides {
		padding-bottom: 0.5rem;
	}
	a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		padding: 0.25rem 1.25rem;
		color: var(--text);
		text-decoration: none;
	}
	a:hover {
		background: var(--bar);
		color: #fff;
	}
	a[aria-current='page'] {
		box-shadow: inset 3px 0 0 var(--accent);
		background: var(--bar);
		color: #fff;
		font-weight: 600;
	}
	.group-name {
		display: block;
		padding: 0.9rem 1.25rem 0.25rem;
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--soft);
	}
	.group a {
		padding-left: 1.75rem;
	}
	.headings a {
		min-height: 2.25rem;
		padding-left: 2.5rem;
		font-size: 0.95rem;
		color: var(--soft);
	}
	.group .headings a {
		padding-left: 3rem;
	}
	.headings ul a,
	.group .headings ul a {
		padding-left: 3.75rem;
		font-size: 0.9rem;
	}
	.headings a:hover {
		color: #fff;
	}
	@media (width >= 60rem) {
		.contents {
			position: sticky;
			top: 1.5rem;
			max-height: calc(100vh - 3rem);
			overflow-y: auto;
		}
		summary {
			display: none;
		}
		/* On a wide screen the contents are always shown, folded or not */
		details::details-content {
			content-visibility: visible;
			display: block;
		}
		.guides {
			padding-top: 0.5rem;
		}
	}
</style>
