# Design System

A comprehensive design system built with SvelteKit, Tailwind CSS, and Storybook.

## 🚀 Features

- **Modern Components**: Button, Input, Card, Badge, and more
- **Layout System**: Container, Grid, Stack for flexible layouts
- **Design Tokens**: Consistent colors, typography, spacing, and more
- **Dark Mode**: Full dark mode support with theme switching
- **Accessibility**: Built with accessibility in mind
- **Storybook**: Interactive component documentation
- **TypeScript**: Full type safety throughout

## 📦 Components

### Basic Components

- **Button**: Various variants (primary, secondary, outline, ghost, destructive)
- **Input**: Form inputs with labels, help text, and error states
- **Card**: Flexible container with different variants
- **Badge**: Status indicators and labels

### Layout Components

- **Container**: Responsive container with max-width constraints
- **Grid**: CSS Grid system with responsive breakpoints
- **Stack**: Flexbox-based layout component

### Theme Components

- **ThemeProvider**: Context provider for theme management
- **ThemeToggle**: Button to switch between light/dark modes

## 🎨 Design Tokens

The design system includes comprehensive design tokens:

- **Colors**: Primary, secondary, neutral, semantic colors
- **Typography**: Font families, sizes, weights, line heights
- **Spacing**: Consistent spacing scale
- **Border Radius**: Rounded corner options
- **Shadows**: Elevation and depth
- **Breakpoints**: Responsive design breakpoints

## 🛠️ Getting Started

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Start Storybook for component documentation:

```bash
npm run storybook
```

### Building

Build for production:

```bash
npm run build
```

Build Storybook:

```bash
npm run build-storybook
```

## 📖 Usage

### Basic Component Usage

```svelte
<script>
	import { Button, Input, Card } from '$lib/components/index.js';
</script>

<Card>
	<Input label="Email" type="email" placeholder="Enter your email" />
	<Button variant="primary">Submit</Button>
</Card>
```

### Theme Usage

```svelte
<script>
	import { ThemeProvider, ThemeToggle } from '$lib/components/index.js';
</script>

<ThemeProvider>
	<div class="bg-background-primary dark:bg-background-dark-primary min-h-screen">
		<ThemeToggle />
		<!-- Your app content -->
	</div>
</ThemeProvider>
```

### Layout Usage

```svelte
<script>
	import { Container, Grid, Stack } from '$lib/components/index.js';
</script>

<Container maxWidth="xl">
	<Stack direction="column" spacing="lg">
		<Grid cols={3} gap="md">
			<div>Item 1</div>
			<div>Item 2</div>
			<div>Item 3</div>
		</Grid>
	</Stack>
</Container>
```

## 🎯 Design Principles

1. **Consistency**: All components follow the same design patterns
2. **Accessibility**: Built with WCAG guidelines in mind
3. **Flexibility**: Components are highly customizable
4. **Performance**: Optimized for speed and efficiency
5. **Developer Experience**: Great TypeScript support and documentation

## 🌙 Dark Mode

The design system includes full dark mode support:

- Automatic system theme detection
- Manual theme switching
- Consistent dark mode colors across all components
- Smooth transitions between themes

## 📚 Storybook

View all components and their variants in Storybook:

```bash
npm run storybook
```

Storybook includes:

- Interactive component playground
- All component variants and states
- Dark mode examples
- Accessibility testing
- Documentation for each component

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details
