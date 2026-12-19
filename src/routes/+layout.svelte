<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { SOURCE } from '#lib/links.ts';
	import { m } from '#lib/paraglide/messages.js';

	let { children }: { children: Snippet } = $props();

	const main = [
		{ to: '/features', name: m.nav_features() },
		{ to: '/apps', name: m.nav_apps() },
		{ to: '/demo', name: m.nav_demo() },
		{ to: '/install', name: m.nav_install() },
		{ to: '/docs', name: m.nav_docs() },
		{ to: '/support', name: m.nav_support() }
	];
	const more = [
		{ to: '/plugins', name: m.nav_plugins() },
		{ to: '/privacy', name: m.nav_privacy() },
		{ to: '/about', name: m.nav_about() }
	];
	const here = (to: string) => (page.url.pathname === to ? 'page' : undefined);
</script>

<a class="skip" href="#content">{m.skip()}</a>

<header>
	<div class="inner bar">
		<a class="brand" href="/" aria-label={m.nav_home()} aria-current={here('/')}>
			<img src="/bookcore-logo-darkmode.svg#svgView(viewBox(16,8,270,206))" alt="" width="42" height="32" />
			<span>{m.site_name()}</span>
		</a>
		<nav aria-label={m.nav_main()}>
			<ul>
				{#each main as { to, name } (to)}
					<li><a href={to} aria-current={here(to)}>{name}</a></li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<main id="content" tabindex="-1">
	{@render children()}
</main>

<footer>
	<nav class="inner" aria-label={m.nav_more()}>
		<ul>
			{#each more as { to, name } (to)}
				<li><a href={to} aria-current={here(to)}>{name}</a></li>
			{/each}
			<li><a href={SOURCE}>{m.nav_source()}</a></li>
		</ul>
	</nav>
</footer>

<style>
	.skip {
		position: absolute;
		left: 1rem;
		top: -5rem;
		z-index: 1;
		padding: 0.5rem 1rem;
		background: var(--accent);
		color: var(--on-accent);
	}
	.skip:focus {
		top: 1rem;
	}
	header,
	footer {
		background: var(--bar);
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0 2rem;
		padding-block: 0.5rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 2.75rem;
		color: #fff;
		font-size: 1.35rem;
		font-weight: 600;
		text-decoration: none;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.5rem;
		padding: 0;
		list-style: none;
	}
	nav a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		color: var(--text);
		text-decoration: none;
		border-block: 2px solid transparent;
	}
	nav a:hover {
		color: #fff;
		border-bottom-color: var(--soft);
	}
	nav a[aria-current] {
		color: #fff;
		border-bottom-color: var(--accent);
	}
	@media (width < 40rem) {
		header ul {
			gap: 0 0.85rem;
			font-size: 1rem;
		}
	}
	main:focus {
		outline: none;
	}
	footer {
		margin-top: 5rem;
		padding-block: 1.25rem;
	}
</style>
