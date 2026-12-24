<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import GuidePage from '#lib/components/GuidePage.svelte';

	let { data } = $props();
</script>

<GuidePage {data} turn={m.docs_admin_pages()} />
