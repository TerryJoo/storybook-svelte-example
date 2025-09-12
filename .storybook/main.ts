import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
	stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|ts|svelte)'],
	addons: [
		'@storybook/addon-svelte-csf',
		'@chromatic-com/storybook',
		'@storybook/addon-docs',
		'@storybook/addon-a11y',
		'@storybook/addon-vitest'
	],
	framework: {
		name: '@storybook/sveltekit',
		options: {}
	},
	viteFinal: async (config) => {
		// Tailwind CSS v4 설정
		const { mergeConfig } = await import('vite');
		return mergeConfig(config, {
			css: {
				postcss: {
					plugins: [
						require('@tailwindcss/postcss')({
							config: './.storybook/tailwind.config.js'
						}),
						require('autoprefixer')
					]
				}
			}
		});
	}
};
export default config;
