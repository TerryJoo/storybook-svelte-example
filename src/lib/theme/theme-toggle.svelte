<script lang="ts">
  import { cn } from '../utils/classnames.js';
  import { currentTheme, themeStore } from './stores.js';

  interface Props {
    /** 토글 버튼의 크기 */
    size?: 'sm' | 'md' | 'lg';
    /** 추가 CSS 클래스 */
    class?: string;
  }

  const { size = 'md', class: className }: Props = $props();

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const classes = cn(
    'inline-flex items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 shadow-sm transition-colors hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700',
    sizeClasses[size],
    className
  );

  function toggleTheme() {
    const current = $themeStore;
    if (current === 'light') {
      themeStore.set('dark');
    } else if (current === 'dark') {
      themeStore.set('system');
    } else {
      themeStore.set('light');
    }
  }

  function getIcon() {
    const theme = $currentTheme;
    if (theme === 'dark') {
      return '🌙'; // 달 아이콘
    } else {
      return '☀️'; // 태양 아이콘
    }
  }

  function getLabel() {
    const stored = $themeStore;
    const current = $currentTheme;
    
    if (stored === 'system') {
      return `System (${current})`;
    }
    return stored.charAt(0).toUpperCase() + stored.slice(1);
  }
</script>

<button
  type="button"
  class={classes}
  onclick={toggleTheme}
  title={getLabel()}
  aria-label={`Switch to ${getLabel()} theme`}
>
  <span class="text-lg">{getIcon()}</span>
</button>
