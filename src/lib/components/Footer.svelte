<script lang="ts">
	import type { Snippet } from 'svelte';
	import ShareBar from './ShareBar.svelte';

	let { children }: { children?: Snippet } = $props();
</script>

<footer class="mx-auto mt-24 w-full max-w-4xl p-8">
	<div class="flex items-center justify-between text-sm text-muted-foreground">
		<div>
			<p>©2026 Tyler Place</p>
		</div>
		<ShareBar />
	</div>
	{@render children?.()}
</footer>
