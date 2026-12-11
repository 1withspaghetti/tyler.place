<script lang="ts">
	import SvelteSeo from 'svelte-seo';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Button } from '#components/ui/button/index.ts';
	import { ChevronLeft } from '@lucide/svelte';
	import Header from '#components/Header.svelte';
	import Footer from '#components/Footer.svelte';
</script>

<SvelteSeo title="Error | Tyler Place" />

<Header />
<div class="flex min-h-screen flex-col items-center pt-24">
	<h1 class="mb-2 font-heading text-6xl font-semibold">{page.status}</h1>
	<p class="mb-4 text-2xl italic">{page.error?.message || 'Unknown :<'}</p>
	<Button href={resolve('/')} variant="default" size="lg"><ChevronLeft /> Go Home</Button>
</div>
<Footer />
