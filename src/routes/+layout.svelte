<script lang="ts">
	import ThemeProvider from '$lib/theme/theme-provider.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<ThemeProvider theme="system">
	{@render children()}
</ThemeProvider>
