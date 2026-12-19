<script lang="ts">
	import { PROBLEMS } from '#lib/links.ts';
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Pending from '#lib/components/Pending.svelte';
	import Section from '#lib/components/Section.svelte';
</script>

<Page title={m.support_title()} description={m.support_description()}>
	<Section
		heading={m.support_ask_h()}
		text={[m.support_ask()]}
	>
		<Pending text={m.support_ask_pending()} />
	</Section>
	<Section
		heading={m.support_report_h()}
		text={[m.support_report()]}
		items={[m.support_report_1(), m.support_report_2(), m.support_report_3()]}
		after={[m.support_report_never()]}
	>
		<p><a href={PROBLEMS}>{m.support_report_link()}</a></p>
	</Section>
	<Section
		heading={m.support_find_h()}
		items={[m.support_find_1(), m.support_find_2(), m.support_find_3(), m.support_find_4()]}
>
		<p><a href="/help/reaching-bookcore-from-outside">{m.reaching_title()}</a></p>
	</Section>
	<Section
		heading={m.support_missing_h()}
		items={[m.support_missing_1(), m.support_missing_2(), m.support_missing_3(), m.support_missing_4()]}
	/>
	<Section
		heading={m.support_password_h()}
		text={[m.support_password()]}
	/>
	<Section
		heading={m.support_server_h()}
		text={[m.support_server()]}
	/>
</Page>
