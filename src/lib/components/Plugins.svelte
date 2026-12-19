<script lang="ts">
	/** Plugins by name, each with what it does */
	let { plugins }: { plugins: { name: string; text: string }[] } = $props();
</script>

<ul>
	{#each plugins as { name, text } (name)}
		<li>
			<h3>{name}</h3>
			<p>{text}</p>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		gap: 1.5rem 3rem;
		width: 100%;
		padding: 0;
		margin: 0.75rem 0 0;
		list-style: none;
	}
	h3 {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 600;
		line-height: 1.3;
	}
	p {
		margin: 0.2rem 0 0;
		color: var(--soft);
	}
</style>
