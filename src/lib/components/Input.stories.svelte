<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Input from './Input.svelte';

  const { Story } = defineMeta({
    title: 'Design System/Input',
    component: Input,
    tags: ['autodocs'],
    argTypes: {
      type: {
        control: { type: 'select' },
        options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
        description: '입력 필드의 타입',
      },
      size: {
        control: { type: 'select' },
        options: ['sm', 'md', 'lg'],
        description: '입력 필드의 크기',
      },
      error: {
        control: { type: 'boolean' },
        description: '에러 상태인지',
      },
      disabled: {
        control: { type: 'boolean' },
        description: '비활성화 상태인지',
      },
      readonly: {
        control: { type: 'boolean' },
        description: '읽기 전용인지',
      },
      required: {
        control: { type: 'boolean' },
        description: '필수 입력인지',
      },
    },
  });
</script>

<!-- Basic Input -->
<Story name="Basic" args={{ placeholder: 'Enter text...' }} />

<!-- With Label -->
<Story name="With Label" args={{ label: 'Username', placeholder: 'Enter your username' }} />

<!-- With Help Text -->
<Story name="With Help Text" args={{ 
  label: 'Password', 
  type: 'password',
  placeholder: 'Enter your password',
  helpText: 'Must be at least 8 characters long'
}} />

<!-- With Error -->
<Story name="With Error" args={{ 
  label: 'Email', 
  type: 'email',
  placeholder: 'Enter your email',
  error: true,
  errorMessage: 'Please enter a valid email address'
}} />

<!-- Required Field -->
<Story name="Required" args={{ 
  label: 'Full Name', 
  placeholder: 'Enter your full name',
  required: true
}} />

<!-- Sizes -->
<Story name="Small" args={{ size: 'sm', placeholder: 'Small input' }} />

<Story name="Medium" args={{ size: 'md', placeholder: 'Medium input' }} />

<Story name="Large" args={{ size: 'lg', placeholder: 'Large input' }} />

<!-- States -->
<Story name="Disabled" args={{ 
  label: 'Disabled Input',
  placeholder: 'This input is disabled',
  disabled: true
}} />

<Story name="Readonly" args={{ 
  label: 'Readonly Input',
  value: 'This value cannot be changed',
  readonly: true
}} />

<!-- Input Types -->
<Story name="Input Types">
  <div class="space-y-4">
    <Input type="text" label="Text" placeholder="Enter text..." />
    <Input type="email" label="Email" placeholder="Enter email..." />
    <Input type="password" label="Password" placeholder="Enter password..." />
    <Input type="number" label="Number" placeholder="Enter number..." />
    <Input type="tel" label="Phone" placeholder="Enter phone number..." />
    <Input type="url" label="URL" placeholder="Enter URL..." />
    <Input type="search" label="Search" placeholder="Search..." />
  </div>
</Story>
