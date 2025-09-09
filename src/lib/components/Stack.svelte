<script lang="ts">
  import { cn } from '../utils/classnames.js';

  interface Props {
    /** 스택의 방향 */
    direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
    /** 스택의 정렬 */
    align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
    /** 스택의 정당화 */
    justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
    /** 스택의 간격 */
    spacing?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** 래핑 여부 */
    wrap?: boolean;
    /** 스택 내용 */
    children: any;
    /** 추가 CSS 클래스 */
    class?: string;
    /** HTML 속성들 */
    [key: string]: any;
  }

  const {
    direction = 'column',
    align = 'stretch',
    justify = 'start',
    spacing = 'md',
    wrap = false,
    children,
    class: className,
    ...rest
  }: Props = $props();

  const baseClasses = 'flex';
  
  const directionClasses = {
    row: 'flex-row',
    column: 'flex-col',
    'row-reverse': 'flex-row-reverse',
    'column-reverse': 'flex-col-reverse',
  };

  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
    baseline: 'items-baseline',
  };

  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  const spacingClasses = {
    none: 'gap-0',
    xs: 'gap-1',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
  };

  const wrapClass = wrap ? 'flex-wrap' : 'flex-nowrap';

  const classes = cn(
    baseClasses,
    directionClasses[direction],
    alignClasses[align],
    justifyClasses[justify],
    spacingClasses[spacing],
    wrapClass,
    className
  );
</script>

<div class={classes} {...rest}>
  {@render children()}
</div>
