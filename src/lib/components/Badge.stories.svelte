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
<Story name="Default" args={{ children: 'Default' }} />

<!-- Variants -->
<Story name="Primary" args={{ variant: 'default', children: 'Primary' }} />

<Story name="Secondary" args={{ variant: 'secondary', children: 'Secondary' }} />

<Story name="Success" args={{ variant: 'success', children: 'Success' }} />

<Story name="Warning" args={{ variant: 'warning', children: 'Warning' }} />

<Story name="Error" args={{ variant: 'error', children: 'Error' }} />

<Story name="Outline" args={{ variant: 'outline', children: 'Outline' }} />

<!-- Sizes -->
<Story name="Small" args={{ size: 'sm', children: 'Small' }} />

<Story name="Medium" args={{ size: 'md', children: 'Medium' }} />

<Story name="Large" args={{ size: 'lg', children: 'Large' }} />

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
