<script lang="ts">
  import { onMount } from 'svelte';
  import { currentTheme, themeStore } from './stores.js';

  let { theme = 'system', children }: { theme: 'light' | 'dark' | 'system', children: any } = $props();

  // 시스템 테마 감지
  function getSystemTheme(): 'light' | 'dark' {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }

  // 테마 적용
  function applyTheme(newTheme: 'light' | 'dark') {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (newTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      currentTheme.set(newTheme);
    }
  }

  // 테마 변경 핸들러
  function handleThemeChange(newTheme: 'light' | 'dark' | 'system') {
    themeStore.set(newTheme);
    
    if (newTheme === 'system') {
      const systemTheme = getSystemTheme();
      applyTheme(systemTheme);
    } else {
      applyTheme(newTheme);
    }
  }

  // 시스템 테마 변경 감지
  function handleSystemThemeChange(e: MediaQueryListEvent) {
    const currentStoredTheme = $themeStore;
    if (currentStoredTheme === 'system') {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  }

  onMount(() => {
    // 초기 테마 적용
    const systemTheme = getSystemTheme();
    if (theme === 'system') {
      applyTheme(systemTheme);
    } else {
      applyTheme(theme);
    }

    // 시스템 테마 변경 감지
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', handleSystemThemeChange);
      
      return () => {
        mediaQuery.removeEventListener('change', handleSystemThemeChange);
      };
    }
  });

  // 테마 스토어 구독
  themeStore.subscribe(handleThemeChange);

  // 공개 API
  export { handleThemeChange };
</script>

<div class="theme-provider">
  {@render children()}
</div>

<style>
  :global(.theme-provider) {
    color-scheme: light;
  }
  
  :global(.dark .theme-provider) {
    color-scheme: dark;
  }
</style>
