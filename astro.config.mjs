// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Generalsans Variable',
			cssVariable: '--font-sans',
			options: {
				variants: [
					{
						weight: '200 700',
						style: 'normal',
						src: ['./src/assets/fonts/GeneralSans-Variable.ttf'],
					},
				],
			},
		},
	],
});
