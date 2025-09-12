<script lang="ts">
  import { cn } from '../utils/classnames.js';

  interface Props {
    /** 카드의 변형 스타일 */
    variant?: 'default' | 'outlined' | 'elevated';
    /** 카드의 크기 */
    size?: 'sm' | 'md' | 'lg';
    /** 클릭 가능한 카드인지 */
    clickable?: boolean;
    /** 호버 효과가 있는지 */
    hoverable?: boolean;
    /** 카드 내용 */
    children: any;
    /** 추가 CSS 클래스 */
    class?: string;
    /** HTML 속성들 */
    [key: string]: any;
  }

  const {
    variant = 'default',
    size = 'md',
    clickable = false,
    hoverable = false,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const baseClasses = 'bg-white border border-neutral-200 rounded-lg overflow-hidden dark:bg-neutral-800 dark:border-neutral-700 transition-colors duration-200';
  
  const variantClasses = {
    default: 'shadow-sm',
    outlined: 'border-neutral-300 shadow-none',
    elevated: 'shadow-lg border-0',
  };

  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const interactiveClasses = cn(
    clickable && 'cursor-pointer transition-all duration-200',
    hoverable && 'hover:shadow-md transition-shadow duration-200',
    clickable && hoverable && 'hover:scale-[1.02]'
  );

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    interactiveClasses,
    className
  );
</script>

{#if clickable}
  <button
    class={classes}
    {...rest}
  >
    {@render children()}
  </button>
{:else}
  <div
    class={classes}
    {...rest}
  >
    {@render children()}
  </div>
{/if}
