<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ThemeToggle from './theme-toggle.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Theme/ThemeToggle',
    component: ThemeToggle,
    tags: ['autodocs'],
    argTypes: {
      size: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg'],
        description: '토글 버튼의 크기',
      },
    },
  });
</script>

<!-- Small -->
<Story name="Small" args={{ size: 'sm' }}>
  <ThemeToggle size="sm" />
</Story>

<!-- Medium -->
<Story name="Medium" args={{ size: 'md' }}>
  <ThemeToggle size="md" />
</Story>

<!-- Large -->
<Story name="Large" args={{ size: 'lg' }}>
  <ThemeToggle size="lg" />
</Story>

<!-- All Sizes -->
<Story name="All Sizes">
  <div class="flex items-center gap-4">
    <div class="text-center">
      <ThemeToggle size="sm" />
      <p class="text-sm text-neutral-600 mt-2">Small</p>
    </div>
    <div class="text-center">
      <ThemeToggle size="md" />
      <p class="text-sm text-neutral-600 mt-2">Medium</p>
    </div>
    <div class="text-center">
      <ThemeToggle size="lg" />
      <p class="text-sm text-neutral-600 mt-2">Large</p>
    </div>
  </div>
</Story>

<!-- In Context -->
<Story name="In Context">
  <div class="bg-white dark:bg-neutral-800 p-6 rounded-lg border border-neutral-200 dark:border-neutral-700">
    <div class="flex justify-between items-center">
      <div>
        <h3 class="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          Theme Toggle Example
        </h3>
        <p class="text-sm text-neutral-600 dark:text-neutral-400">
          Click the theme toggle to switch between light and dark modes
        </p>
      </div>
      <ThemeToggle size="md" />
    </div>
  </div>
</Story>
