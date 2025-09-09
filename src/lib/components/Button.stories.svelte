<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import { fn } from 'storybook/test';
  import Button from './Button.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
      variant: {
        control: { type: 'select' },
        options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
        description: '버튼의 시각적 스타일',
      },
      size: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg', 'xl'],
        description: '버튼의 크기',
      },
      disabled: {
        control: { type: 'boolean' },
        description: '버튼이 비활성화 상태인지',
      },
      loading: {
        control: { type: 'boolean' },
        description: '로딩 상태인지',
      },
      fullWidth: {
        control: { type: 'boolean' },
        description: '전체 너비를 차지하는지',
      },
    },
    args: {
      onclick: fn(),
    }
  });
</script>

<!-- Primary Button -->
<Story name="Primary" args={{ variant: 'primary', children: 'Primary Button' }} />

<!-- Secondary Button -->
<Story name="Secondary" args={{ variant: 'secondary', children: 'Secondary Button' }} />

<!-- Outline Button -->
<Story name="Outline" args={{ variant: 'outline', children: 'Outline Button' }} />

<!-- Ghost Button -->
<Story name="Ghost" args={{ variant: 'ghost', children: 'Ghost Button' }} />

<!-- Destructive Button -->
<Story name="Destructive" args={{ variant: 'destructive', children: 'Destructive Button' }} />

<!-- Sizes -->
<Story name="Small" args={{ size: 'sm', children: 'Small Button' }} />

<Story name="Medium" args={{ size: 'md', children: 'Medium Button' }} />

<Story name="Large" args={{ size: 'lg', children: 'Large Button' }} />

<Story name="Extra Large" args={{ size: 'xl', children: 'Extra Large Button' }} />

<!-- States -->
<Story name="Disabled" args={{ disabled: true, children: 'Disabled Button' }} />

<Story name="Loading" args={{ loading: true, children: 'Loading Button' }} />

<Story name="Full Width" args={{ fullWidth: true, children: 'Full Width Button' }} />

<!-- All Variants -->
<Story name="All Variants">
  <div class="space-y-4">
    <div class="flex gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
    <div class="flex gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  </div>
</Story>
