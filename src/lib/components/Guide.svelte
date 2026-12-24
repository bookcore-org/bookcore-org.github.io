<script lang="ts">
	/** A guide made into HTML by the build, with its pictures, each of which opens at its full size when pressed */
	let { html }: { html: string } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-at-html-tags -- the site's own guides, made into HTML by the build -->
<div class="guide">{@html html}</div>

<style>
	.guide {
		max-width: 50rem;
	}
	.guide :global(:is(p, ul, ol, pre, table, figure) + :is(p, ul, ol, pre, table, figure)) {
		margin-top: 1rem;
	}
	.guide :global(:is(p, ul, ol, dl)) {
		max-width: 38rem;
	}
	.guide :global(h2) {
		margin: 3rem 0 0.75rem;
		padding-top: 2rem;
		border-top: 1px solid var(--line);
	}
	.guide :global(h2:first-child) {
		margin-top: 0;
		padding-top: 0;
		border-top: 0;
	}
	.guide :global(h3) {
		margin: 2rem 0 0.5rem;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.3;
	}
	.guide :global(:is(ul, ol)) {
		margin: 0;
		padding-left: 1.2rem;
	}
	.guide :global(li + li) {
		margin-top: 0.5rem;
	}
	.guide :global(li::marker) {
		color: var(--accent);
	}
	.guide :global(li > p + p) {
		margin-top: 0.5rem;
	}
	.guide :global(strong) {
		font-weight: 600;
		color: #fff;
	}
	.guide :global(code) {
		font-size: 0.92em;
		overflow-wrap: anywhere;
	}
	.guide :global(pre) {
		white-space: pre-wrap;
		padding: 0.9rem 1.1rem;
		background: var(--bar);
	}
	.guide :global(blockquote) {
		max-width: 38rem;
		margin: 1rem 0 0;
		padding: 0.6rem 1rem;
		border-left: 3px solid var(--accent);
		background: var(--bar);
	}
	.guide :global(blockquote p) {
		margin: 0;
	}

	/* A part BookCore doesn't have yet, with DRAFT across it */
	.guide :global(.draft) {
		margin-top: 1.5rem;
		padding: 0.2rem 1.25rem 1.25rem;
		border: 2px dashed var(--accent);
		background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='220'%3E%3Ctext x='180' y='130' text-anchor='middle' transform='rotate(-24 180 110)' font-family='sans-serif' font-size='78' font-weight='700' letter-spacing='8' fill='%23ffffff' fill-opacity='0.07'%3EDRAFT%3C/text%3E%3C/svg%3E") repeat;
	}
	.guide :global(.draft-note) {
		margin: 0.8rem 0 0;
		color: var(--accent);
		font-weight: 600;
	}

	/* A picture still to be taken, in the draft */
	.guide :global(.pending) {
		padding: 0.6rem 1rem;
		border: 1px dashed #8a8a8a;
		color: var(--soft);
	}

	/* A picture and its caption */
	.guide :global(figure) {
		margin: 1.5rem 0 0;
	}
	.guide :global(.open) {
		display: block;
		width: 100%;
		padding: 0;
		border: 1px solid var(--line);
		border-radius: 4px;
		background: none;
		cursor: zoom-in;
	}
	.guide :global(.open:hover) {
		border-color: var(--accent);
	}
	.guide :global(.open img) {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 3px;
	}
	.guide :global(.larger) {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.guide :global(figcaption) {
		margin-top: 0.5rem;
		font-size: 1rem;
		color: var(--soft);
	}
	.guide :global(figcaption a) {
		margin-left: 0.5rem;
		white-space: nowrap;
	}

	/* The picture at its full size, over the page */
	.guide :global(dialog) {
		max-width: 96vw;
		max-height: 96vh;
		overflow: auto;
		padding: 0;
		border: 1px solid var(--line);
		background: var(--bar);
		color: var(--text);
	}
	.guide :global(dialog::backdrop) {
		background: rgb(0 0 0 / 0.85);
	}
	.guide :global(dialog .bar) {
		position: sticky;
		top: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.4rem 0.5rem 0.4rem 1rem;
		background: var(--bar);
	}
	.guide :global(dialog .bar p) {
		font-weight: 600;
	}
	.guide :global(dialog button) {
		min-height: 2.75rem;
		padding: 0 1.1rem;
		border: 0;
		border-radius: 3px;
		background: var(--accent);
		color: var(--on-accent);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
	.guide :global(dialog button:hover) {
		background: var(--accent-hover);
	}
	.guide :global(dialog img) {
		display: block;
		width: auto;
		max-width: 100%;
		height: auto;
	}
</style>
