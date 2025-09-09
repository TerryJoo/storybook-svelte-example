<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Grid from './Grid.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Layout/Grid',
    component: Grid,
    tags: ['autodocs'],
    argTypes: {
      cols: {
        control: { type: 'select' },
        options: [1, 2, 3, 4, 5, 6, 12],
        description: '그리드의 열 수',
      },
      gap: {
        control: { type: 'select' },
        options: ['none', 'sm', 'md', 'lg', 'xl'],
        description: '그리드 간격',
      },
    },
  });
</script>

<!-- Basic Grid -->
<Story name="Basic" args={{ cols: 3 }}>
  <Grid cols={3}>
    <div class="bg-primary-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-primary-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-primary-300 p-4 rounded text-center">Item 3</div>
  </Grid>
</Story>

<!-- Column Counts -->
<Story name="OneColumn" args={{ cols: 1 }}>
  <Grid cols={1}>
    <div class="bg-red-100 p-4 rounded text-center">Single Column</div>
  </Grid>
</Story>

<Story name="TwoColumns" args={{ cols: 2 }}>
  <Grid cols={2}>
    <div class="bg-orange-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-orange-200 p-4 rounded text-center">Item 2</div>
  </Grid>
</Story>

<Story name="ThreeColumns" args={{ cols: 3 }}>
  <Grid cols={3}>
    <div class="bg-yellow-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-yellow-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-yellow-300 p-4 rounded text-center">Item 3</div>
  </Grid>
</Story>

<Story name="FourColumns" args={{ cols: 4 }}>
  <Grid cols={4}>
    <div class="bg-green-100 p-4 rounded text-center">1</div>
    <div class="bg-green-200 p-4 rounded text-center">2</div>
    <div class="bg-green-300 p-4 rounded text-center">3</div>
    <div class="bg-green-400 p-4 rounded text-center">4</div>
  </Grid>
</Story>

<Story name="SixColumns" args={{ cols: 6 }}>
  <Grid cols={6}>
    <div class="bg-blue-100 p-2 rounded text-center text-sm">1</div>
    <div class="bg-blue-200 p-2 rounded text-center text-sm">2</div>
    <div class="bg-blue-300 p-2 rounded text-center text-sm">3</div>
    <div class="bg-blue-400 p-2 rounded text-center text-sm">4</div>
    <div class="bg-blue-500 p-2 rounded text-center text-sm">5</div>
    <div class="bg-blue-600 p-2 rounded text-center text-sm">6</div>
  </Grid>
</Story>

<Story name="TwelveColumns" args={{ cols: 12 }}>
  <Grid cols={12}>
    <div class="bg-purple-100 p-1 rounded text-center text-xs">1</div>
    <div class="bg-purple-200 p-1 rounded text-center text-xs">2</div>
    <div class="bg-purple-300 p-1 rounded text-center text-xs">3</div>
    <div class="bg-purple-400 p-1 rounded text-center text-xs">4</div>
    <div class="bg-purple-500 p-1 rounded text-center text-xs">5</div>
    <div class="bg-purple-600 p-1 rounded text-center text-xs">6</div>
    <div class="bg-purple-700 p-1 rounded text-center text-xs">7</div>
    <div class="bg-purple-800 p-1 rounded text-center text-xs">8</div>
    <div class="bg-purple-900 p-1 rounded text-center text-xs">9</div>
    <div class="bg-purple-950 p-1 rounded text-center text-xs">10</div>
    <div class="bg-purple-100 p-1 rounded text-center text-xs">11</div>
    <div class="bg-purple-200 p-1 rounded text-center text-xs">12</div>
  </Grid>
</Story>

<!-- Gap Variants -->
<Story name="No Gap" args={{ cols: 3, gap: 'none' }}>
  <Grid cols={3} gap="none">
    <div class="bg-red-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-red-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-red-300 p-4 rounded text-center">Item 3</div>
  </Grid>
</Story>

<Story name="Small Gap" args={{ cols: 3, gap: 'sm' }}>
  <Grid cols={3} gap="sm">
    <div class="bg-orange-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-orange-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-orange-300 p-4 rounded text-center">Item 3</div>
  </Grid>
</Story>

<Story name="Medium Gap" args={{ cols: 3, gap: 'md' }}>
  <Grid cols={3} gap="md">
    <div class="bg-yellow-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-yellow-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-yellow-300 p-4 rounded text-center">Item 3</div>
  </Grid>
</Story>

<Story name="Large Gap" args={{ cols: 3, gap: 'lg' }}>
  <Grid cols={3} gap="lg">
    <div class="bg-green-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-green-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-green-300 p-4 rounded text-center">Item 3</div>
  </Grid>
</Story>

<Story name="Extra Large Gap" args={{ cols: 3, gap: 'xl' }}>
  <Grid cols={3} gap="xl">
    <div class="bg-blue-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-blue-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-blue-300 p-4 rounded text-center">Item 3</div>
  </Grid>
</Story>

<!-- Responsive Grid -->
<Story name="Responsive">
  <Grid cols={1} responsive={{ sm: 2, md: 3, lg: 4 }}>
    <div class="bg-purple-100 p-4 rounded text-center">Item 1</div>
    <div class="bg-purple-200 p-4 rounded text-center">Item 2</div>
    <div class="bg-purple-300 p-4 rounded text-center">Item 3</div>
    <div class="bg-purple-400 p-4 rounded text-center">Item 4</div>
    <div class="bg-purple-500 p-4 rounded text-center">Item 5</div>
    <div class="bg-purple-600 p-4 rounded text-center">Item 6</div>
  </Grid>
</Story>

<!-- All Gaps -->
<Story name="All Gaps">
  <div class="space-y-4">
    <div>
      <h4 class="text-sm font-medium mb-2">No Gap</h4>
      <Grid cols={3} gap="none">
        <div class="bg-red-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-red-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-red-300 p-2 rounded text-center text-sm">3</div>
      </Grid>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Small Gap</h4>
      <Grid cols={3} gap="sm">
        <div class="bg-orange-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-orange-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-orange-300 p-2 rounded text-center text-sm">3</div>
      </Grid>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Medium Gap</h4>
      <Grid cols={3} gap="md">
        <div class="bg-yellow-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-yellow-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-yellow-300 p-2 rounded text-center text-sm">3</div>
      </Grid>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Large Gap</h4>
      <Grid cols={3} gap="lg">
        <div class="bg-green-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-green-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-green-300 p-2 rounded text-center text-sm">3</div>
      </Grid>
    </div>
    <div>
      <h4 class="text-sm font-medium mb-2">Extra Large Gap</h4>
      <Grid cols={3} gap="xl">
        <div class="bg-blue-100 p-2 rounded text-center text-sm">1</div>
        <div class="bg-blue-200 p-2 rounded text-center text-sm">2</div>
        <div class="bg-blue-300 p-2 rounded text-center text-sm">3</div>
      </Grid>
    </div>
  </div>
</Story>
