<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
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
      onclick: () => {},
    }
  });
</script>

<!-- Primary Button -->
<Story name="Primary" args={{ variant: 'primary' }}>
  <Button variant="primary">Primary Button</Button>
</Story>

<!-- Secondary Button -->
<Story name="Secondary" args={{ variant: 'secondary' }}>
  <Button variant="secondary">Secondary Button</Button>
</Story>

<!-- Outline Button -->
<Story name="Outline" args={{ variant: 'outline' }}>
  <Button variant="outline">Outline Button</Button>
</Story>

<!-- Ghost Button -->
<Story name="Ghost" args={{ variant: 'ghost' }}>
  <Button variant="ghost">Ghost Button</Button>
</Story>

<!-- Destructive Button -->
<Story name="Destructive" args={{ variant: 'destructive' }}>
  <Button variant="destructive">Destructive Button</Button>
</Story>

<!-- Sizes -->
<Story name="Small">
  <Button size="sm">Small Button</Button>
</Story>

<Story name="Medium">
  <Button size="md">Medium Button</Button>
</Story>

<Story name="Large">
  <Button size="lg">Large Button</Button>
</Story>

<Story name="Extra Large">
  <Button size="xl">Extra Large Button</Button>
</Story>

<!-- States -->
<Story name="Disabled">
  <Button disabled>Disabled Button</Button>
</Story>

<Story name="Loading">
  <Button loading>Loading Button</Button>
</Story>

<Story name="Full Width">
  <Button fullWidth>Full Width Button</Button>
</Story>

<!-- All Variants -->
<Story name="All Variants" args={{ variant: 'primary' }}>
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
