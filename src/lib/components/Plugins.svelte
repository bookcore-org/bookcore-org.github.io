<script lang="ts">
	/** Plugins in groups, each group with its name, and each plugin by name with what it does, a row each */
	let { groups }: { groups: { name?: string; plugins: { name: string; text: string }[] }[] } = $props();
</script>

{#each groups as group, at (group.name ?? at)}
	<div class="group">
		{#if group.name}<h3>{group.name}</h3>{/if}
		<dl>
			{#each group.plugins as { name, text } (name)}
				<div>
					<dt>{name}</dt>
					<dd>{text}</dd>
				</div>
			{/each}
		</dl>
	</div>
{/each}

<style>
	.group {
		width: 100%;
		margin-top: 1rem;
	}
	h3 {
		margin: 0 0 0.25rem;
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--accent);
	}
	dl {
		margin: 0;
	}
	dl > div {
		display: grid;
		gap: 0.15rem 2rem;
		padding: 0.7rem 0;
		border-top: 1px solid var(--line);
	}
	dl > div:last-child {
		border-bottom: 1px solid var(--line);
	}
	dt {
		font-weight: 600;
	}
	dd {
		max-width: 40rem;
		margin: 0;
		color: var(--soft);
	}
	@media (width >= 44rem) {
		dl > div {
			grid-template-columns: 13rem minmax(0, 1fr);
		}
	}
</style>
