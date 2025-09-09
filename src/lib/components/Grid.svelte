<script lang="ts">
  import { cn } from '../utils/classnames.js';

  interface Props {
    /** 그리드의 열 수 */
    cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
    /** 반응형 그리드 설정 */
    responsive?: {
      sm?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
      md?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
      lg?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
      xl?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
    };
    /** 그리드 간격 */
    gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    /** 그리드 내용 */
    children: any;
    /** 추가 CSS 클래스 */
    class?: string;
    /** HTML 속성들 */
    [key: string]: any;
  }

  const {
    cols = 1,
    responsive = {},
    gap = 'md',
    children,
    class: className,
    ...rest
  }: Props = $props();

  const baseClasses = 'grid';
  
  const colsClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6',
    12: 'grid-cols-12',
  };

  const responsiveClasses = Object.entries(responsive)
    .map(([breakpoint, cols]) => {
      const breakpointClasses = {
        sm: 'sm:grid-cols-',
        md: 'md:grid-cols-',
        lg: 'lg:grid-cols-',
        xl: 'xl:grid-cols-',
      };
      return `${breakpointClasses[breakpoint as keyof typeof breakpointClasses]}${cols}`;
    })
    .join(' ');

  const gapClasses = {
    none: 'gap-0',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
  };

  const classes = cn(
    baseClasses,
    colsClasses[cols],
    responsiveClasses,
    gapClasses[gap],
    className
  );
</script>

<div class={classes} {...rest}>
  {@render children()}
</div>
