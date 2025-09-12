import type { Preview } from '@storybook/sveltekit';
import '../src/app.css';

const preview: Preview = {
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		},
		backgrounds: {
			default: 'light',
			values: [
				{
					name: 'light',
					value: '#ffffff'
				},
				{
					name: 'dark',
					value: '#0f172a'
				}
			]
		}
	},
	globalTypes: {
		theme: {
			description: 'Global theme for components',
			defaultValue: 'light',
			toolbar: {
				title: 'Theme',
				icon: 'circlehollow',
				items: [
					{ value: 'light', title: 'Light', icon: 'circlehollow' },
					{ value: 'dark', title: 'Dark', icon: 'circle' }
				],
				dynamicTitle: true
			}
		}
	},
	decorators: [
		(Story, context) => {
			const theme = context.globals.theme || 'light';
			return {
				Component: Story,
				props: {
					...context.args
				},
				onMount: () => {
					if (typeof document !== 'undefined') {
						const root = document.documentElement;
						if (theme === 'dark') {
							root.classList.add('dark');
						} else {
							root.classList.remove('dark');
						}
					}
				}
			};
		}
	]
};

export default preview;
