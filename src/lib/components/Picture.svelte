<script lang="ts">
	/** A picture of BookCore, 1280 by 800, which opens at its full size when it is pressed */
	let { name, alt, sizes, first = false }: { name: string; alt: string; sizes: string; first?: boolean } =
		$props();

	const at = (width: number) => `/pictures/${name}-${width}.webp`;
</script>

<a href={at(2560)} data-sveltekit-reload>
	<img
		src={at(1280)}
		srcset="{at(720)} 720w, {at(1280)} 1280w, {at(2560)} 2560w"
		{sizes}
		{alt}
		width="1280"
		height="800"
		loading={first ? 'eager' : 'lazy'}
		decoding="async"
	/>
</a>

<style>
	a {
		display: block;
	}
	img {
		display: block;
		width: 100%;
		height: auto;
		border: 1px solid #4a4a4a;
		border-radius: 4px;
	}
	a:hover img {
		border-color: var(--accent);
	}
</style>
