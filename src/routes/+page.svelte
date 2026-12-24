<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Phones from '#lib/components/Phones.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import Soon from '#lib/components/Soon.svelte';
	import Planned from '#lib/components/Planned.svelte';
	import PlannedMark from '#lib/components/PlannedMark.svelte';

	const does = [
		{ heading: m.home_container_h(), text: m.home_container() },
		{ heading: m.home_files_h(), text: m.home_files() },
		{ heading: m.home_formats_h(), text: m.home_formats() },
		{ heading: m.home_mags_h(), text: m.home_mags() },
		{ heading: m.home_games_h(), text: m.home_games() },
		{ heading: m.home_turn_h(), text: m.home_turn() },
		{ heading: m.home_place_h(), text: m.home_place() },
		{ heading: m.home_people_h(), text: m.home_people(), draft: m.home_people_draft() },
		{ heading: m.home_details_h(), text: m.home_details() },
		{ heading: m.home_private_h(), text: m.home_private() },
		{ heading: m.home_plugins_h(), text: m.home_plugins() },
		{ heading: m.home_free_h(), text: m.home_free() }
	];
	const pictures = [
		{ name: 'reader', title: m.shot_reader(), alt: m.alt_reader() },
		{ name: 'comic', title: m.shot_comic(), alt: m.alt_comic() },
		{ name: 'panels', title: m.shot_panels(), alt: m.alt_panels() },
		{ name: 'library', title: m.shot_library(), alt: m.alt_library() },
		{ name: 'magazine', title: m.shot_magazine(), alt: m.alt_magazine() },
		{ name: 'games', title: m.shot_games(), alt: m.alt_games() },
		{ name: 'book', title: m.shot_book(), alt: m.alt_book() },
		{ name: 'series', title: m.shot_series(), alt: m.alt_series() },
		{ name: 'highlights', title: m.shot_highlights(), alt: m.alt_highlights() },
		{ name: 'stats', title: m.shot_stats(), alt: m.alt_stats() },
		{ name: 'doctor', title: m.shot_doctor(), alt: m.alt_doctor() }
	];
</script>

<svelte:head>
	<title>{m.site_name()}</title>
	<meta name="description" content={m.home_description()} />
</svelte:head>

<div class="inner opening">
	<div class="title">
		<h1>{m.home_title()}</h1>
		<Soon />
	</div>
	<p>{m.home_description()}</p>
	<div class="ways">
		<a class="main" href="/features">{m.home_see()}</a>
		<a class="other" href="/install">{m.home_install()}</a>
	</div>
</div>

<div class="inner">
	<Picture name="home" alt={m.alt_home()} sizes="(width >= 72rem) 68rem, 94vw" first />
</div>

<div class="inner">
	<p class="idea">{m.home_idea()}</p>

	<section>
		<h2>{m.home_does_h()}</h2>
		<ul class="does">
			{#each does as { heading, text, draft } (heading)}
				<li>
					<h3>{heading}</h3>
					<p>{text}</p>
					{#if draft}<p class="draft line"><span class="draft-tag">{m.draft_tag()}</span> {draft}<PlannedMark /></p>{/if}
				</li>
			{/each}
		</ul>
		<p class="on"><a href="/features">{m.home_more_features()}</a></p>
	</section>

	<section>
		<h2>{m.home_look_h()}</h2>
		<ul class="pictures">
			{#each pictures as { name, title, alt }, at (name)}
				<li>
					<figure>
						<Picture {name} {alt} sizes={at ? '(width >= 52rem) 34rem, 94vw' : '(width >= 72rem) 68rem, 94vw'} />
						<figcaption>{title}</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
		<p class="credit">{m.shot_credit()}</p>
	</section>

	<section>
		<h2>{m.home_app_h()}</h2>
		<p>{m.home_app()}</p>
		<Phones />
		<p class="on"><a href="/apps">{m.home_app_link()}</a></p>
	</section>
	<Planned />
</div>

<style>
	.opening {
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(2rem, 4vw, 3rem);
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
	}
	.ways {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.75rem;
	}
	.ways a {
		padding: 0.6rem 1.25rem;
		border: 1px solid var(--accent);
		border-radius: 4px;
		font-weight: 600;
		text-decoration: none;
	}
	.main {
		background: var(--accent);
		color: var(--on-accent);
	}
	.main:hover {
		background: var(--accent-hover);
		color: var(--on-accent);
	}
	.ways .other {
		border-color: #8a8a8a;
		color: var(--text);
	}
	.ways .other:hover {
		background: var(--rail);
		color: #fff;
	}
	.idea {
		max-width: 46rem;
		margin-top: 3.5rem;
		font-size: 1.5rem;
		line-height: 1.4;
	}
	section {
		margin-top: 4rem;
	}
	h2 {
		font-size: 1.75rem;
	}
	h3 {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.3;
	}
	h2 + p {
		margin-top: 0.6rem;
	}
	.on {
		margin-top: 1.25rem;
	}
	ul {
		display: grid;
		padding: 0;
		margin-top: 1.5rem;
		list-style: none;
	}
	.does {
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		gap: 1.75rem 3rem;
	}
	.does p {
		margin-top: 0.2rem;
		color: var(--soft);
	}
	.pictures {
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
		gap: 1.5rem 1.25rem;
	}
	@media (width >= 52rem) {
		.pictures {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 2.25rem 2rem;
		}
		.pictures li:first-child {
			grid-column: 1 / -1;
		}
	}
	figure {
		margin: 0;
	}
	.credit {
		max-width: 46rem;
		margin-top: 2rem;
		color: var(--soft);
		font-size: 0.95rem;
	}
	figcaption {
		margin-top: 0.6rem;
		font-weight: 600;
	}
</style>
