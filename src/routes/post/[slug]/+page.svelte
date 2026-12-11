<script lang="ts">
	import { Separator } from '#components/ui/separator/index.ts';
	import type { PageData } from './$types';
	import { resolve } from '$app/paths';
	import SvelteSeo from 'svelte-seo';
	import '@twinkleplop/theme-github/dark';

	let { data }: { data: PageData } = $props();

	const post = $derived(data.post);

	const Content = $derived(post.Content);
</script>

<SvelteSeo
	title="{post.title} | Tyler Place"
	description={post.desc}
	openGraph={{
		title: post.title,
		description: post.desc,
		url: 'https://tyler.place' + resolve('/post/[slug]', { slug: post.slug }),
		type: 'website',
		images: post.cover
			? [
					{
						url: post.cover.img.src,
						width: post.cover.img.w,
						height: post.cover.img.h,
						alt: post.coverAlt
					}
				]
			: undefined,
		site_name: 'Tyler.Place',
		article: {
			author: ['Tyler Place'],
			published_time: post.date ? new Date(post.date).toISOString() : undefined,
			modified_time: post.edited ? new Date(post.edited).toISOString() : undefined
		}
	}}
/>

<article class="mx-auto flex w-full max-w-4xl flex-col p-4 sm:p-8">
	<h1 class="mb-4 text-center font-heading text-4xl font-bold">
		{post.title ?? 'Untitled'}
	</h1>
	<div class="text-center text-muted-foreground">
		<p>
			{#if post.date}{new Date(post.date).toLocaleDateString()} &nbsp;|&nbsp;{/if}
			By <a href={resolve('/')} class="underline">Tyler Place</a>
			{#if post.edited}&nbsp;|&nbsp; Edited {new Date(post.edited).toLocaleDateString()}{/if}
		</p>
	</div>

	{#if post.cover}
		<picture>
			{#each Object.entries(post.cover.sources) as [format, srcset] (format)}
				<source {srcset} type={'image/' + format} />
			{/each}
			<img
				src={post.cover.img.src}
				alt={post.coverAlt}
				style:background-image={post.lqip ? `url('${post.lqip.lqip}')` : undefined}
				style:background-size="cover"
				style:font-size="0"
				class="my-8 aspect-video w-full object-cover object-center"
			/>
		</picture>
	{:else}
		<Separator class="my-8" />
	{/if}

	<div class="mx-auto prose prose-base lg:prose-lg dark:prose-invert prose-headings:font-heading">
		<Content />
	</div>
</article>
