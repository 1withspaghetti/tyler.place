import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import lqip from 'vite-plugin-lqip';
import { imagetools } from 'vite-imagetools';
import { external_links } from '@mdsvex/plugin-external-links';

export default defineConfig({
	plugins: [
		tailwindcss(),
		lqip(),
		imagetools({
			defaultDirectives: (url) => {
				if (url.searchParams.has('post-cover')) {
					return new URLSearchParams(
						'aspect=16:9&w=320;640;960;1280;1920&fit=cover&position=center&format=avif;webp'
					);
				} else if (url.searchParams.has('post-image')) {
					return new URLSearchParams('w=640;960;1280;1920&format=avif;webp&withoutEnlargement');
				}

				return new URLSearchParams();
			}
		}),
		mdsvex({
			extensions: ['.svx', '.md'],
			heading_ids: true,
			smart_punctuation: true,
			plugins: [external_links({ target: '_blank', new_tab_label: 'opens in a new tab' })]
		}),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			extensions: ['.svelte', '.svx', '.md']
		})
	]
});
