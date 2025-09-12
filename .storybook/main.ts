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
		// Tailwind CSS 설정을 스토리북에서도 사용할 수 있도록 설정
		if (config.css) {
			config.css.postcss = {
				plugins: [
					require('tailwindcss')({
						config: './.storybook/tailwind.config.js'
					}),
					require('autoprefixer')
				]
			};
		}
		return config;
	}
};
export default config;
