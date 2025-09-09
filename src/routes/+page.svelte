<script lang="ts">
  import {
  	Badge,
  	Button,
  	Card,
  	Container,
  	Grid,
  	Input,
  	Stack,
  	ThemeProvider,
  	ThemeToggle
  } from '$lib/components/index.js';
</script>

<ThemeProvider theme="system">
  <div class="min-h-screen bg-background-primary dark:bg-background-dark-primary">
    <Container maxWidth="xl" padding="lg">
      <Stack direction="column" spacing="xl">
        <!-- Header -->
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-4xl font-bold text-text-primary dark:text-text-dark-primary mb-2">
              Design System
            </h1>
            <p class="text-text-secondary dark:text-text-dark-secondary">
              A comprehensive design system built with SvelteKit and Tailwind CSS
            </p>
          </div>
          <ThemeToggle size="lg" />
        </div>

        <!-- Buttons Section -->
        <Card>
          <h2 class="text-2xl font-semibold mb-4 text-text-primary dark:text-text-dark-primary">
            Buttons
          </h2>
          <Stack direction="column" spacing="md">
            <div>
              <h3 class="text-lg font-medium mb-2 text-text-primary dark:text-text-dark-primary">
                Variants
              </h3>
              <Stack direction="row" spacing="sm" wrap={true}>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </Stack>
            </div>
            <div>
              <h3 class="text-lg font-medium mb-2 text-text-primary dark:text-text-dark-primary">
                Sizes
              </h3>
              <Stack direction="row" spacing="sm" align="center">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button size="xl">Extra Large</Button>
              </Stack>
            </div>
            <div>
              <h3 class="text-lg font-medium mb-2 text-text-primary dark:text-text-dark-primary">
                States
              </h3>
              <Stack direction="row" spacing="sm">
                <Button>Normal</Button>
                <Button disabled>Disabled</Button>
                <Button loading>Loading</Button>
                <Button fullWidth>Full Width</Button>
              </Stack>
            </div>
          </Stack>
        </Card>

        <!-- Form Elements Section -->
        <Card>
          <h2 class="text-2xl font-semibold mb-4 text-text-primary dark:text-text-dark-primary">
            Form Elements
          </h2>
          <Grid cols={2} gap="lg">
            <div>
              <Input 
                label="Username" 
                placeholder="Enter your username"
                helpText="This will be your public display name"
              />
            </div>
            <div>
              <Input 
                label="Email" 
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <Input 
                label="Password" 
                type="password"
                placeholder="Enter your password"
                helpText="Must be at least 8 characters"
              />
            </div>
            <div>
              <Input 
                label="Phone" 
                type="tel"
                placeholder="Enter your phone number"
              />
            </div>
          </Grid>
        </Card>

        <!-- Cards and Badges Section -->
        <Card>
          <h2 class="text-2xl font-semibold mb-4 text-text-primary dark:text-text-dark-primary">
            Cards & Badges
          </h2>
          <Grid cols={3} gap="md">
            <Card variant="default">
              <h3 class="text-lg font-semibold mb-2 text-text-primary dark:text-text-dark-primary">
                Default Card
              </h3>
              <p class="text-text-secondary dark:text-text-dark-secondary mb-3">
                This is a default card with shadow.
              </p>
              <Stack direction="row" spacing="sm">
                <Badge variant="success">Active</Badge>
                <Badge variant="secondary">New</Badge>
              </Stack>
            </Card>
            <Card variant="outlined">
              <h3 class="text-lg font-semibold mb-2 text-text-primary dark:text-text-dark-primary">
                Outlined Card
              </h3>
              <p class="text-text-secondary dark:text-text-dark-secondary mb-3">
                This is an outlined card without shadow.
              </p>
              <Stack direction="row" spacing="sm">
                <Badge variant="warning">Pending</Badge>
                <Badge variant="outline">Draft</Badge>
              </Stack>
            </Card>
            <Card variant="elevated">
              <h3 class="text-lg font-semibold mb-2 text-text-primary dark:text-text-dark-primary">
                Elevated Card
              </h3>
              <p class="text-text-secondary dark:text-text-dark-secondary mb-3">
                This is an elevated card with large shadow.
              </p>
              <Stack direction="row" spacing="sm">
                <Badge variant="error">Error</Badge>
                <Badge variant="default">Featured</Badge>
              </Stack>
            </Card>
          </Grid>
        </Card>

        <!-- Layout Section -->
        <Card>
          <h2 class="text-2xl font-semibold mb-4 text-text-primary dark:text-text-dark-primary">
            Layout Components
          </h2>
          <Stack direction="column" spacing="lg">
            <div>
              <h3 class="text-lg font-medium mb-2 text-text-primary dark:text-text-dark-primary">
                Grid System
              </h3>
              <Grid cols={4} gap="md">
                <div class="bg-primary-100 dark:bg-primary-900 p-4 rounded text-center text-sm">
                  Column 1
                </div>
                <div class="bg-primary-200 dark:bg-primary-800 p-4 rounded text-center text-sm">
                  Column 2
                </div>
                <div class="bg-primary-300 dark:bg-primary-700 p-4 rounded text-center text-sm">
                  Column 3
                </div>
                <div class="bg-primary-400 dark:bg-primary-600 p-4 rounded text-center text-sm">
                  Column 4
                </div>
              </Grid>
            </div>
            <div>
              <h3 class="text-lg font-medium mb-2 text-text-primary dark:text-text-dark-primary">
                Stack Layout
              </h3>
              <Stack direction="row" spacing="md" justify="between" align="center">
                <div class="bg-secondary-100 dark:bg-secondary-800 p-3 rounded text-center text-sm">
                  Item 1
                </div>
                <div class="bg-secondary-200 dark:bg-secondary-700 p-3 rounded text-center text-sm">
                  Item 2
                </div>
                <div class="bg-secondary-300 dark:bg-secondary-600 p-3 rounded text-center text-sm">
                  Item 3
                </div>
              </Stack>
            </div>
          </Stack>
        </Card>

        <!-- Footer -->
        <div class="text-center py-8 border-t border-neutral-200 dark:border-neutral-700">
          <p class="text-text-tertiary dark:text-text-dark-tertiary">
            Built with ❤️ using SvelteKit, Tailwind CSS, and Storybook
          </p>
        </div>
      </Stack>
    </Container>
  </div>
</ThemeProvider>
