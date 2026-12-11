<script lang="ts">
	import type { Post } from '@/posts';
	import * as Card from '#lib/components/ui/card/index.ts';
	import { Button } from './ui/button';
	import { resolve } from '$app/paths';
	import { ExternalLink } from '@lucide/svelte';

	let { post }: { post: Post } = $props();
</script>

<Card.Root class="w-full max-w-xs pt-0">
	{#if post.cover}
		<a href={resolve('/post/[slug]', { slug: post.slug })}>
			<picture>
				{#each Object.entries(post.cover.sources) as [format, srcset] (format)}
					<source {srcset} type={'image/' + format} sizes="320px" />
				{/each}
				<img
					src={post.cover.img.src}
					alt={post.coverAlt}
					loading="lazy"
					style:background-image={post.lqip ? `url('${post.lqip.lqip}')` : undefined}
					style:background-size="cover"
					style:font-size="0"
					class="aspect-video w-full max-w-xs object-cover object-center"
				/>
			</picture>
		</a>
	{/if}
	<Card.Header>
		<Card.Title class="line-clamp-1">
			<a href={resolve('/post/[slug]', { slug: post.slug })}>{post.title || 'Untitled'}</a>
		</Card.Title>
		{#if post.date}
			<Card.Description class="mt-1">
				{new Date(post.date).toLocaleDateString()}
			</Card.Description>
		{/if}
		{#if post.desc}
			<Card.Description class="line-clamp-3">
				{post.desc}
			</Card.Description>
		{/if}
	</Card.Header>
	<Card.Footer class="gap-2">
		{#if post.actionHref}
			<Button variant="default" size="lg" href={post.actionHref} class="flex-1">
				{post.actionText || 'Visit'}
				<ExternalLink class="size-4" />
			</Button>
		{/if}
		<Button
			variant="outline"
			size="lg"
			href={resolve('/post/[slug]', { slug: post.slug })}
			class="flex-1"
		>
			Read More
		</Button>
	</Card.Footer>
</Card.Root>
