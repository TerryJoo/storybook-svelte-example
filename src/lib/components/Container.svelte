<script lang="ts">
  import { cn } from '../utils/classnames.js';

  interface Props {
    /** 컨테이너의 최대 너비 */
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
    /** 컨테이너의 패딩 */
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    /** 컨테이너 내용 */
    children: any;
    /** 추가 CSS 클래스 */
    class?: string;
    /** HTML 속성들 */
    [key: string]: any;
  }

  const {
    maxWidth = 'xl',
    padding = 'md',
    children,
    class: className,
    ...rest
  }: Props = $props();

  const baseClasses = 'mx-auto w-full';
  
  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full',
  };

  const paddingClasses = {
    none: '',
    sm: 'px-4',
    md: 'px-6',
    lg: 'px-8',
    xl: 'px-12',
  };

  const classes = cn(
    baseClasses,
    maxWidthClasses[maxWidth],
    paddingClasses[padding],
    className
  );
</script>

<div class={classes} {...rest}>
  {@render children()}
</div>
