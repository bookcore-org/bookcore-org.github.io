<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Page from '#lib/components/Page.svelte';
	import Pending from '#lib/components/Pending.svelte';
	import Section from '#lib/components/Section.svelte';

	const sections = [
		{ id: 'app', name: m.privacy_app_h() },
		{ id: 'device', name: m.privacy_device_h() },
		{ id: 'asks', name: m.privacy_asks_h() },
		{ id: 'server', name: m.privacy_server_h() },
		{ id: 'apple', name: m.privacy_apple_h() },
		{ id: 'website', name: m.privacy_site_h() },
		{ id: 'writing', name: m.privacy_write_h() },
		{ id: 'changes', name: m.privacy_change_h() }
	];
</script>

<Page title={m.privacy_title()} description={m.privacy_description()} {sections}>
	<Pending text={m.privacy_date_pending()} />
	<Section
		id="app"
		heading={m.privacy_app_h()}
		text={[m.privacy_app()]}
		items={[m.privacy_app_1(), m.privacy_app_2(), m.privacy_app_3(), m.privacy_app_4(), m.privacy_app_5(), m.privacy_app_6()]}
		after={[m.privacy_app_who(), m.privacy_app_none()]}
	/>
	<Section
		id="device"
		heading={m.privacy_device_h()}
		items={[m.privacy_device_1(), m.privacy_device_2(), m.privacy_device_3()]}
		after={[m.privacy_device_forget()]}
	/>
	<Section
		id="asks"
		heading={m.privacy_asks_h()}
		items={[m.privacy_asks_1(), m.privacy_asks_2()]}
	/>
	<Section
		id="server"
		heading={m.privacy_server_h()}
		text={[m.privacy_server_1(), m.privacy_server_2()]}
		items={[
			m.privacy_server_books(),
			m.privacy_server_authors(),
			m.privacy_server_games(),
			m.privacy_server_pictures(),
			m.privacy_server_models()
		]}
	/>
	<Section
		id="apple"
		heading={m.privacy_apple_h()}
		text={[m.privacy_apple()]}
	/>
	<Section
		id="website"
		heading={m.privacy_site_h()}
		text={[m.privacy_site()]}
	/>
	<Section
		id="writing"
		heading={m.privacy_write_h()}
		text={[m.privacy_write()]}
	>
		<Pending text={m.privacy_write_pending()} />
	</Section>
	<Section
		id="changes"
		heading={m.privacy_change_h()}
		text={[m.privacy_change()]}
	>
		<Pending text={m.privacy_change_pending()} />
	</Section>
</Page>
