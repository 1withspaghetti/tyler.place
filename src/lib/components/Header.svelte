<script lang="ts">
	import { resolve } from '$app/paths';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#utils';
	import { Button } from '#lib/components/ui/button/index.ts';

	let { class: className, ...restProps }: HTMLAttributes<HTMLElement> = $props();
</script>

<header class={cn('sticky top-0 z-20 w-full font-heading', className)} {...restProps}>
	<nav class="w-full border-b bg-background px-8 py-2">
		<Button variant="link" href={resolve('/')} class="font-heading text-lg">Tyler.Place</Button>
	</nav>
</header>
