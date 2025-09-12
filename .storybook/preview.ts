import type { Preview } from '@storybook/sveltekit';
import '../src/app.css';

// 커스텀 색상 CSS를 직접 추가
const customColors = `
  .bg-primary-600 { background-color: #0284c7 !important; }
  .bg-primary-700 { background-color: #0369a1 !important; }
  .text-white { color: #ffffff !important; }
  .bg-secondary-100 { background-color: #f1f5f9 !important; }
  .text-secondary-900 { color: #0f172a !important; }
  .bg-error-600 { background-color: #dc2626 !important; }
  .bg-error-700 { background-color: #b91c1c !important; }
  .bg-error-100 { background-color: #fee2e2 !important; }
  .text-error-800 { color: #991b1b !important; }
  .bg-success-100 { background-color: #dcfce7 !important; }
  .text-success-800 { color: #166534 !important; }
  .bg-warning-100 { background-color: #fef3c7 !important; }
  .text-warning-800 { color: #92400e !important; }
  .border-neutral-300 { border-color: #d4d4d4 !important; }
  .text-neutral-700 { color: #404040 !important; }
  .hover\\:bg-neutral-50:hover { background-color: #fafafa !important; }
  .hover\\:bg-neutral-100:hover { background-color: #f5f5f5 !important; }
  .hover\\:bg-primary-700:hover { background-color: #0369a1 !important; }
  .hover\\:bg-secondary-200:hover { background-color: #e2e8f0 !important; }
  .hover\\:bg-error-700:hover { background-color: #b91c1c !important; }
`;

// 스타일을 동적으로 추가
if (typeof document !== 'undefined') {
	const style = document.createElement('style');
	style.textContent = customColors;
	document.head.appendChild(style);
}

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
				items: ['light', 'dark'],
				dynamicTitle: true
			}
		}
	}
};

export default preview;
