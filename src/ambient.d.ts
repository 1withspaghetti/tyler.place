declare module '*?lqip' {
	import type { LqipExport } from '#lib/types/lqip.ts';
	const lqip: LqipExport;
	export default lqip;
}

// vite-imagetools

declare module '*&url' {
	import type { URLExport } from '#lib/types/imageTools.ts';
	const url: URLExport;
	export default url;
}

declare module '*&as=metadata' {
	import type { MetadataExport } from '#lib/types/imageTools.ts';
	const meta: MetadataExport;
	export default meta;
}

declare module '*&as=picture' {
	import type { PictureExport } from '#lib/types/imageTools.ts';
	const picture: PictureExport;
	export default picture;
}

declare module '*&inline' {
	import type { InlineExport } from '#lib/types/imageTools.ts';
	const inline: InlineExport;
	export default inline;
}

// mdsvex

declare module '*.md' {
	import type { MarkdownExport, ComponentExport } from '#lib/types/mdsvex.ts';
	import type { PictureExport } from '#lib/types/imageTools.ts';
	import type { LqipExport } from '#lib/types/lqip.ts';

	export default class Comp extends ComponentExport {}

	export const metadata: MarkdownExport;
	export const cover: PictureExport | undefined;
	export const lqip: LqipExport | undefined;
}
