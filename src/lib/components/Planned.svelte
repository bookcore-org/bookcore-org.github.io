<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
</script>

<!-- The note at the end of a page with parts marked DRAFT, which their * links to -->
<p class="planned" id="planned"><span aria-hidden="true">*</span> {m.planned_note()}</p>

<style>
	.planned {
		max-width: 38rem;
		margin-top: 3rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--line);
		color: var(--soft);
		font-size: 0.9rem;
	}
	span {
		color: var(--accent);
		font-weight: 700;
	}
</style>
