<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Stack from './Stack.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Layout/Stack',
    component: Stack,
    tags: ['autodocs'],
    argTypes: {
      direction: {
        control: { type: 'select' },
        options: ['row', 'column', 'row-reverse', 'column-reverse'],
        description: '스택의 방향',
      },
      align: {
        control: { type: 'select' },
        options: ['start', 'center', 'end', 'stretch', 'baseline'],
        description: '스택의 정렬',
      },
      justify: {
        control: { type: 'select' },
        options: ['start', 'center', 'end', 'between', 'around', 'evenly'],
        description: '스택의 정당화',
      },
      spacing: {
        control: { type: 'select' },
        options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
        description: '스택의 간격',
      },
      wrap: {
        control: { type: 'boolean' },
        description: '래핑 여부',
      },
    },
  });
</script>

<!-- Basic Stack -->
<Story name="Basic" args={{ direction: 'column' }}>
  <Stack direction="column">
    <div class="bg-primary-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-primary-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-primary-300 p-4 rounded text-center">Item 3</div>
  </Stack>
</Story>

<!-- Directions -->
<Story name="Row" args={{ direction: 'row' }}>
  <Stack direction="row">
    <div class="bg-red-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-red-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-red-300 p-4 rounded text-center">Item 3</div>
  </Stack>
</Story>

<Story name="Column" args={{ direction: 'column' }}>
  <Stack direction="column">
    <div class="bg-orange-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-orange-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-orange-300 p-4 rounded text-center">Item 3</div>
  </Stack>
</Story>

<Story name="Row Reverse" args={{ direction: 'row-reverse' }}>
  <Stack direction="row-reverse">
    <div class="bg-yellow-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-yellow-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-yellow-300 p-4 rounded text-center">Item 3</div>
  </Stack>
</Story>

<Story name="Column Reverse" args={{ direction: 'column-reverse' }}>
  <Stack direction="column-reverse">
    <div class="bg-green-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-green-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-green-300 p-4 rounded text-center">Item 3</div>
  </Stack>
</Story>

<!-- Alignment -->
<Story name="Align Start" args={{ direction: 'row', align: 'start' }}>
  <Stack direction="row" align="start" class="h-32">
    <div class="bg-blue-100 p-2 rounded text-center text-sm">Short</div>
    <div class="bg-blue-200 p-4 rounded text-center">Medium Height</div>
    <div class="bg-blue-300 p-6 rounded text-center">Tall Item</div>
  </Stack>
</Story>

<Story name="Align Center" args={{ direction: 'row', align: 'center' }}>
  <Stack direction="row" align="center" class="h-32">
    <div class="bg-purple-100 p-2 rounded text-center text-sm">Short</div>
    <div class="bg-purple-200 p-4 rounded text-center">Medium Height</div>
    <div class="bg-purple-300 p-6 rounded text-center">Tall Item</div>
  </Stack>
</Story>

<Story name="Align End" args={{ direction: 'row', align: 'end' }}>
  <Stack direction="row" align="end" class="h-32">
    <div class="bg-pink-100 p-2 rounded text-center text-sm">Short</div>
    <div class="bg-pink-200 p-4 rounded text-center">Medium Height</div>
    <div class="bg-pink-300 p-6 rounded text-center">Tall Item</div>
  </Stack>
</Story>

<Story name="Align Stretch" args={{ direction: 'row', align: 'stretch' }}>
  <Stack direction="row" align="stretch" class="h-32">
    <div class="bg-indigo-100 p-2 rounded text-center text-sm">Short</div>
    <div class="bg-indigo-200 p-4 rounded text-center">Medium Height</div>
    <div class="bg-indigo-300 p-6 rounded text-center">Tall Item</div>
  </Stack>
</Story>

<!-- Justification -->
<Story name="Justify Start" args={{ direction: 'row', justify: 'start' }}>
  <Stack direction="row" justify="start" class="w-full">
    <div class="bg-red-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-red-200 p-2 rounded text-center text-sm">Item 2</div>
  </Stack>
</Story>

<Story name="Justify Center" args={{ direction: 'row', justify: 'center' }}>
  <Stack direction="row" justify="center" class="w-full">
    <div class="bg-orange-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-orange-200 p-2 rounded text-center text-sm">Item 2</div>
  </Stack>
</Story>

<Story name="Justify End" args={{ direction: 'row', justify: 'end' }}>
  <Stack direction="row" justify="end" class="w-full">
    <div class="bg-yellow-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-yellow-200 p-2 rounded text-center text-sm">Item 2</div>
  </Stack>
</Story>

<Story name="Justify Between" args={{ direction: 'row', justify: 'between' }}>
  <Stack direction="row" justify="between" class="w-full">
    <div class="bg-green-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-green-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-green-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<Story name="Justify Around" args={{ direction: 'row', justify: 'around' }}>
  <Stack direction="row" justify="around" class="w-full">
    <div class="bg-blue-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-blue-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-blue-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<Story name="Justify Evenly" args={{ direction: 'row', justify: 'evenly' }}>
  <Stack direction="row" justify="evenly" class="w-full">
    <div class="bg-purple-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-purple-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-purple-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<!-- Spacing -->
<Story name="No Spacing" args={{ direction: 'row', spacing: 'none' }}>
  <Stack direction="row" spacing="none">
    <div class="bg-red-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-red-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-red-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<Story name="Extra Small Spacing" args={{ direction: 'row', spacing: 'xs' }}>
  <Stack direction="row" spacing="xs">
    <div class="bg-orange-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-orange-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-orange-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<Story name="Small Spacing" args={{ direction: 'row', spacing: 'sm' }}>
  <Stack direction="row" spacing="sm">
    <div class="bg-yellow-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-yellow-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-yellow-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<Story name="Medium Spacing" args={{ direction: 'row', spacing: 'md' }}>
  <Stack direction="row" spacing="md">
    <div class="bg-green-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-green-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-green-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<Story name="Large Spacing" args={{ direction: 'row', spacing: 'lg' }}>
  <Stack direction="row" spacing="lg">
    <div class="bg-blue-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-blue-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-blue-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<Story name="Extra Large Spacing" args={{ direction: 'row', spacing: 'xl' }}>
  <Stack direction="row" spacing="xl">
    <div class="bg-purple-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-purple-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-purple-300 p-2 rounded text-center text-sm">Item 3</div>
  </Stack>
</Story>

<!-- Wrap -->
<Story name="No Wrap" args={{ direction: 'row', wrap: false }}>
  <Stack direction="row" wrap={false} class="w-64">
    <div class="bg-pink-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-pink-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-pink-300 p-2 rounded text-center text-sm">Item 3</div>
    <div class="bg-pink-400 p-2 rounded text-center text-sm">Item 4</div>
    <div class="bg-pink-500 p-2 rounded text-center text-sm">Item 5</div>
  </Stack>
</Story>

<Story name="With Wrap" args={{ direction: 'row', wrap: true }}>
  <Stack direction="row" wrap={true} class="w-64">
    <div class="bg-indigo-100 p-2 rounded text-center text-sm">Item 1</div>
    <div class="bg-indigo-200 p-2 rounded text-center text-sm">Item 2</div>
    <div class="bg-indigo-300 p-2 rounded text-center text-sm">Item 3</div>
    <div class="bg-indigo-400 p-2 rounded text-center text-sm">Item 4</div>
    <div class="bg-indigo-500 p-2 rounded text-center text-sm">Item 5</div>
  </Stack>
</Story>

<!-- All Spacings -->
<Story name="All Spacings">
  <div class="space-y-4">
    <div>
      <h4 class="text-sm font-medium mb-2">No Spacing</h4>
      <Stack direction="row" spacing="none">
        <div class="bg-red-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-red-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-red-300 p-2 rounded text-center text-sm">3</div>
      </Stack>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Extra Small</h4>
      <Stack direction="row" spacing="xs">
        <div class="bg-orange-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-orange-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-orange-300 p-2 rounded text-center text-sm">3</div>
      </Stack>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Small</h4>
      <Stack direction="row" spacing="sm">
        <div class="bg-yellow-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-yellow-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-yellow-300 p-2 rounded text-center text-sm">3</div>
      </Stack>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Medium</h4>
      <Stack direction="row" spacing="md">
        <div class="bg-green-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-green-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-green-300 p-2 rounded text-center text-sm">3</div>
      </Stack>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Large</h4>
      <Stack direction="row" spacing="lg">
        <div class="bg-blue-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-blue-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-blue-300 p-2 rounded text-center text-sm">3</div>
      </Stack>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Extra Large</h4>
      <Stack direction="row" spacing="xl">
        <div class="bg-purple-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-purple-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-purple-300 p-2 rounded text-center text-sm">3</div>
      </Stack>
    </div>
  </div>
</Story>
