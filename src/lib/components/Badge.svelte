<script lang="ts">
  import { cn } from '../utils/classnames.js';

  interface Props {
    /** 배지의 변형 스타일 */
    variant?: 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';
    /** 배지의 크기 */
    size?: 'sm' | 'md' | 'lg';
    /** 배지 내용 */
    children: any;
    /** 추가 CSS 클래스 */
    class?: string;
    /** HTML 속성들 */
    [key: string]: any;
  }

  const {
    variant = 'default',
    size = 'md',
    children,
    class: className,
    ...rest
  }: Props = $props();

  const baseClasses = 'inline-flex items-center font-medium rounded-full';
  
  const variantClasses = {
    default: 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200',
    secondary: 'bg-secondary-100 text-secondary-800 dark:bg-secondary-800 dark:text-secondary-200',
    success: 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200',
    warning: 'bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200',
    error: 'bg-error-100 text-error-800 dark:bg-error-900 dark:text-error-200',
    outline: 'border border-neutral-300 text-neutral-700 bg-transparent dark:border-neutral-600 dark:text-neutral-300',
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-2.5 py-1.5 text-sm',
    lg: 'px-3 py-2 text-base',
  };

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );
</script>

<span class={classes} {...rest}>
  {@render children()}
</span>
