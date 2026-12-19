<script lang="ts">
	/** Marks in the draft what is still to be decided or drawn */
	let { text, tall = false }: { text: string; tall?: boolean } = $props();

	// svelte-ignore state_referenced_locally
	if (import.meta.env.VITE_DRAFT !== 'on') throw new Error(`Not ready to publish. ${text}`);
</script>

<p class={{ tall }}>{text}</p>

<style>
	p {
		max-width: 38rem;
		padding: 0.6rem 1rem;
		border: 1px dashed #8a8a8a;
		color: var(--soft);
	}
	.tall {
		display: grid;
		place-items: center;
		max-width: 100%;
		aspect-ratio: 16 / 10;
		text-align: center;
	}
</style>
