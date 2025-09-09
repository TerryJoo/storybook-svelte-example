import { writable } from 'svelte/store';

export const themeStore = writable<'light' | 'dark' | 'system'>('system');
export const currentTheme = writable<'light' | 'dark'>('light');
