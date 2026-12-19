<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';

	/** Two screens of the iPhone app, each of which opens at its full size when it is pressed */
	const screens = [
		{ name: 'phone-home', title: m.shot_phone_home(), alt: m.alt_phone_home() },
		{ name: 'phone-reader', title: m.shot_phone_reader(), alt: m.alt_phone_reader() }
	];
	const at = (name: string, width: number) => `/pictures/${name}-${width}.webp`;
</script>

<ul>
	{#each screens as { name, title, alt } (name)}
		<li>
			<figure>
				<a href={at(name, 1170)} data-sveltekit-reload>
					<img
						src={at(name, 720)}
						srcset="{at(name, 360)} 360w, {at(name, 720)} 720w, {at(name, 1170)} 1170w"
						sizes="(width >= 36rem) 16rem, 45vw"
						{alt}
						width="1170"
						height="2532"
						loading="lazy"
						decoding="async"
					/>
				</a>
				<figcaption>{title}</figcaption>
			</figure>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 16rem));
		gap: 1.25rem clamp(1rem, 4vw, 2rem);
		padding: 0;
		margin: 1.75rem 0 0;
		list-style: none;
	}
	li {
		margin: 0;
	}
	figure {
		margin: 0;
	}
	a {
		display: block;
	}
	img {
		display: block;
		width: 100%;
		height: auto;
		border: 1px solid #4a4a4a;
		border-radius: 1.25rem;
	}
	a:hover img {
		border-color: var(--accent);
	}
	figcaption {
		margin-top: 0.6rem;
		font-weight: 600;
	}
</style>
