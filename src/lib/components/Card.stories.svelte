<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Card from './Card.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Card',
    component: Card,
    tags: ['autodocs'],
    argTypes: {
      variant: {
        control: { type: 'select' },
        options: ['default', 'outlined', 'elevated'],
        description: '카드의 변형 스타일',
      },
      size: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg'],
        description: '카드의 크기',
      },
      clickable: {
        control: { type: 'boolean' },
        description: '클릭 가능한 카드인지',
      },
      hoverable: {
        control: { type: 'boolean' },
        description: '호버 효과가 있는지',
      },
    },
  });
</script>

<!-- Basic Card -->
<Story name="Basic">
  <Card>
    <h3 class="text-lg font-semibold mb-2">Card Title</h3>
    <p class="text-neutral-600">This is a basic card with some content.</p>
  </Card>
</Story>

<!-- Default Variant -->
<Story name="Default" args={{ variant: 'default' }}>
  <Card variant="default">
    <h3 class="text-lg font-semibold mb-2">Default Card</h3>
    <p class="text-neutral-600">This is a default card with shadow.</p>
  </Card>
</Story>

<!-- Outlined Variant -->
<Story name="Outlined" args={{ variant: 'outlined' }}>
  <Card variant="outlined">
    <h3 class="text-lg font-semibold mb-2">Outlined Card</h3>
    <p class="text-neutral-600">This is an outlined card without shadow.</p>
  </Card>
</Story>

<!-- Elevated Variant -->
<Story name="Elevated" args={{ variant: 'elevated' }}>
  <Card variant="elevated">
    <h3 class="text-lg font-semibold mb-2">Elevated Card</h3>
    <p class="text-neutral-600">This is an elevated card with large shadow.</p>
  </Card>
</Story>

<!-- Sizes -->
<Story name="Small" args={{ size: 'sm' }}>
  <Card size="sm">
    <h3 class="text-base font-semibold mb-1">Small Card</h3>
    <p class="text-sm text-neutral-600">Small card content.</p>
  </Card>
</Story>

<Story name="Medium" args={{ size: 'md' }}>
  <Card size="md">
    <h3 class="text-lg font-semibold mb-2">Medium Card</h3>
    <p class="text-neutral-600">Medium card content.</p>
  </Card>
</Story>

<Story name="Large" args={{ size: 'lg' }}>
  <Card size="lg">
    <h3 class="text-xl font-semibold mb-3">Large Card</h3>
    <p class="text-lg text-neutral-600">Large card content with more padding.</p>
  </Card>
</Story>

<!-- Interactive Cards -->
<Story name="Clickable" args={{ clickable: true }}>
  <Card clickable>
    <h3 class="text-lg font-semibold mb-2">Clickable Card</h3>
    <p class="text-neutral-600">This card can be clicked.</p>
  </Card>
</Story>

<Story name="Hoverable" args={{ hoverable: true }}>
  <Card hoverable>
    <h3 class="text-lg font-semibold mb-2">Hoverable Card</h3>
    <p class="text-neutral-600">Hover over this card to see the effect.</p>
  </Card>
</Story>

<Story name="Interactive" args={{ clickable: true, hoverable: true }}>
  <Card clickable hoverable>
    <h3 class="text-lg font-semibold mb-2">Interactive Card</h3>
    <p class="text-neutral-600">This card is both clickable and hoverable.</p>
  </Card>
</Story>

<!-- Card with Image -->
<Story name="With Image">
  <Card>
    <img src="https://via.placeholder.com/400x200" alt="" class="w-full h-48 object-cover mb-4 rounded" />
    <h3 class="text-lg font-semibold mb-2">Card with Image</h3>
    <p class="text-neutral-600">This card includes an image at the top.</p>
  </Card>
</Story>

<!-- All Variants -->
<Story name="All Variants">
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <Card variant="default">
      <h3 class="text-lg font-semibold mb-2">Default</h3>
      <p class="text-neutral-600">Default card style.</p>
    </Card>
    <Card variant="outlined">
      <h3 class="text-lg font-semibold mb-2">Outlined</h3>
      <p class="text-neutral-600">Outlined card style.</p>
    </Card>
    <Card variant="elevated">
      <h3 class="text-lg font-semibold mb-2">Elevated</h3>
      <p class="text-neutral-600">Elevated card style.</p>
    </Card>
  </div>
</Story>
