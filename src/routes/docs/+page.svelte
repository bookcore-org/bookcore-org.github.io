<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Section from '#lib/components/Section.svelte';
	import DocsContents from '#lib/components/DocsContents.svelte';

	let { data } = $props();
</script>

{#snippet grouped(groups: typeof data.groups)}
	<ul class="groups">
		{#each groups as group (group.name)}
			<li>
				<h3>{group.name}</h3>
				<p class="note">{group.note}</p>
				<ul>
					{#each group.pages as page (page.href)}
						<li><a href={page.href}>{page.title}</a><span>{page.description}</span></li>
					{/each}
				</ul>
			</li>
		{/each}
	</ul>
{/snippet}

<Page title={m.docs_title()} description={m.docs_description()}>
	{#snippet side()}<DocsContents contents={data.contents} />{/snippet}
	<Section id="start" heading={m.docs_start_h()} text={[m.docs_start_1()]}>
		<p class="start"><a href={data.start.href}>{data.start.title}</a>: {data.start.description}</p>
	</Section>
	<Section id="how-to" heading={m.docs_howto_h()} text={[m.docs_howto_1()]}>
		{@render grouped(data.howTo)}
	</Section>
	<Section id="questions" heading={m.docs_faq_h()} text={[m.docs_faq_1()]}>
		<p class="start"><a href={data.faq.href}>{data.faq.title}</a>: {data.faq.description}</p>
	</Section>
	<Section id="admin" heading={m.docs_admin_h()} text={[m.docs_admin_1(), m.docs_admin_2()]}>
		<p class="start"><a href={data.home.href}>{data.home.title}</a>: {data.home.description}</p>
		{@render grouped(data.groups)}
	</Section>
</Page>

<style>
	.start {
		max-width: 38rem;
	}
	.groups {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		gap: 2rem 3rem;
		width: 100%;
		margin-top: 0.75rem;
		padding: 0;
		list-style: none;
	}
	h3 {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 600;
		line-height: 1.3;
	}
	.note {
		margin: 0.15rem 0 0.5rem;
		color: var(--soft);
	}
	.groups ul {
		display: grid;
		gap: 0.6rem;
		padding: 0;
		list-style: none;
	}
	.groups a {
		font-weight: 600;
	}
	.groups span {
		display: block;
		font-size: 1rem;
		color: var(--soft);
	}
</style>
