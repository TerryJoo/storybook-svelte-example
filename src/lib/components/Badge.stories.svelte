<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Badge from './Badge.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Badge',
    component: Badge,
    tags: ['autodocs'],
    argTypes: {
      variant: {
        control: { type: 'select' },
        options: ['default', 'secondary', 'success', 'warning', 'error', 'outline'],
        description: '배지의 변형 스타일',
      },
      size: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg'],
        description: '배지의 크기',
      },
    },
  });
</script>

<!-- Default Badge -->
<Story name="Default">
  <Badge>Default</Badge>
</Story>

<!-- Variants -->
<Story name="Primary">
  <Badge variant="default">Primary</Badge>
</Story>

<Story name="Secondary">
  <Badge variant="secondary">Secondary</Badge>
</Story>

<Story name="Success">
  <Badge variant="success">Success</Badge>
</Story>

<Story name="Warning">
  <Badge variant="warning">Warning</Badge>
</Story>

<Story name="Error">
  <Badge variant="error">Error</Badge>
</Story>

<Story name="Outline">
  <Badge variant="outline">Outline</Badge>
</Story>

<!-- Sizes -->
<Story name="Small">
  <Badge size="sm">Small</Badge>
</Story>

<Story name="Medium">
  <Badge size="md">Medium</Badge>
</Story>

<Story name="Large">
  <Badge size="lg">Large</Badge>
</Story>

<!-- With Numbers -->
<Story name="With Numbers">
  <div class="flex gap-2">
    <Badge variant="default">1</Badge>
    <Badge variant="secondary">2</Badge>
    <Badge variant="success">3</Badge>
    <Badge variant="warning">4</Badge>
    <Badge variant="error">5</Badge>
  </div>
</Story>

<!-- With Text -->
<Story name="With Text">
  <div class="flex gap-2 flex-wrap">
    <Badge variant="default">New</Badge>
    <Badge variant="success">Active</Badge>
    <Badge variant="warning">Pending</Badge>
    <Badge variant="error">Failed</Badge>
    <Badge variant="outline">Draft</Badge>
  </div>
</Story>

<!-- All Variants -->
<Story name="All Variants">
  <div class="space-y-4">
    <div class="flex gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
    <div class="flex gap-2">
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  </div>
</Story>
