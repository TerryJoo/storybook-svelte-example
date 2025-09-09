<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Container from './Container.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Layout/Container',
    component: Container,
    tags: ['autodocs'],
    argTypes: {
      maxWidth: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg', 'xl', '2xl', 'full'],
        description: '컨테이너의 최대 너비',
      },
      padding: {
        control: { type: 'select' },
        options: ['none', 'sm', 'md', 'lg', 'xl'],
        description: '컨테이너의 패딩',
      },
    },
  });
</script>

<!-- Basic Container -->
<Story name="Basic">
  <Container>
    <div class="bg-neutral-100 p-4 rounded">
      <h3 class="text-lg font-semibold mb-2">Container Content</h3>
      <p class="text-neutral-600">This is content inside a container.</p>
    </div>
  </Container>
</Story>

<!-- Max Widths -->
<Story name="Small" args={{ maxWidth: 'sm' }}>
  <Container maxWidth="sm">
    <div class="bg-primary-100 p-4 rounded text-center">
      <p>Small container (max-width: 24rem)</p>
    </div>
  </Container>
</Story>

<Story name="Medium" args={{ maxWidth: 'md' }}>
  <Container maxWidth="md">
    <div class="bg-primary-100 p-4 rounded text-center">
      <p>Medium container (max-width: 28rem)</p>
    </div>
  </Container>
</Story>

<Story name="Large" args={{ maxWidth: 'lg' }}>
  <Container maxWidth="lg">
    <div class="bg-primary-100 p-4 rounded text-center">
      <p>Large container (max-width: 32rem)</p>
    </div>
  </Container>
</Story>

<Story name="Extra Large" args={{ maxWidth: 'xl' }}>
  <Container maxWidth="xl">
    <div class="bg-primary-100 p-4 rounded text-center">
      <p>Extra Large container (max-width: 36rem)</p>
    </div>
  </Container>
</Story>

<Story name="2X Large" exportName="ExtraLarge2X" args={{ maxWidth: '2xl' }}>
  <Container maxWidth="2xl">
    <div class="bg-primary-100 p-4 rounded text-center">
      <p>2X Large container (max-width: 42rem)</p>
    </div>
  </Container>
</Story>

<Story name="Full Width" args={{ maxWidth: 'full' }}>
  <Container maxWidth="full">
    <div class="bg-primary-100 p-4 rounded text-center">
      <p>Full width container (no max-width)</p>
    </div>
  </Container>
</Story>

<!-- Padding Variants -->
<Story name="No Padding" args={{ padding: 'none' }}>
  <Container padding="none">
    <div class="bg-neutral-200 p-4 rounded">
      <p>Container with no padding</p>
    </div>
  </Container>
</Story>

<Story name="Small Padding" args={{ padding: 'sm' }}>
  <Container padding="sm">
    <div class="bg-neutral-200 p-4 rounded">
      <p>Container with small padding</p>
    </div>
  </Container>
</Story>

<Story name="Medium Padding" args={{ padding: 'md' }}>
  <Container padding="md">
    <div class="bg-neutral-200 p-4 rounded">
      <p>Container with medium padding</p>
    </div>
  </Container>
</Story>

<Story name="Large Padding" args={{ padding: 'lg' }}>
  <Container padding="lg">
    <div class="bg-neutral-200 p-4 rounded">
      <p>Container with large padding</p>
    </div>
  </Container>
</Story>

<Story name="Extra Large Padding" args={{ padding: 'xl' }}>
  <Container padding="xl">
    <div class="bg-neutral-200 p-4 rounded">
      <p>Container with extra large padding</p>
    </div>
  </Container>
</Story>

<!-- All Max Widths -->
<Story name="All Max Widths">
  <div class="space-y-4">
    <Container maxWidth="sm">
      <div class="bg-red-100 p-2 rounded text-center text-sm">Small</div>
    </Container>
    <Container maxWidth="md">
      <div class="bg-orange-100 p-2 rounded text-center text-sm">Medium</div>
    </Container>
    <Container maxWidth="lg">
      <div class="bg-yellow-100 p-2 rounded text-center text-sm">Large</div>
    </Container>
    <Container maxWidth="xl">
      <div class="bg-green-100 p-2 rounded text-center text-sm">Extra Large</div>
    </Container>
    <Container maxWidth="2xl">
      <div class="bg-blue-100 p-2 rounded text-center text-sm">2X Large</div>
    </Container>
  </div>
</Story>
