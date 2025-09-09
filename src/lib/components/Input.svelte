<script lang="ts">
  import { cn } from '../utils/classnames.js';

  interface Props {
    /** 입력 필드의 타입 */
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
    /** 입력 필드의 크기 */
    size?: 'sm' | 'md' | 'lg';
    /** 에러 상태인지 */
    error?: boolean;
    /** 비활성화 상태인지 */
    disabled?: boolean;
    /** 읽기 전용인지 */
    readonly?: boolean;
    /** 플레이스홀더 텍스트 */
    placeholder?: string;
    /** 입력 필드의 값 */
    value?: string;
    /** 라벨 텍스트 */
    label?: string;
    /** 도움말 텍스트 */
    helpText?: string;
    /** 에러 메시지 */
    errorMessage?: string;
    /** 필수 입력인지 */
    required?: boolean;
    /** 추가 CSS 클래스 */
    class?: string;
    /** HTML 속성들 */
    [key: string]: any;
  }

  const {
    type = 'text',
    size = 'md',
    error = false,
    disabled = false,
    readonly = false,
    placeholder,
    value: initialValue = '',
    label,
    helpText,
    errorMessage,
    required = false,
    class: className,
    ...rest
  }: Props = $props();

  let value = $state(initialValue);

  const baseClasses = 'block w-full border border-neutral-300 rounded-md shadow-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors dark:border-neutral-600 dark:bg-neutral-700 dark:text-white dark:placeholder-neutral-500';
  
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
  };

  const stateClasses = {
    normal: 'focus:border-primary-500 focus:ring-primary-500',
    error: 'border-error-300 focus:border-error-500 focus:ring-error-500',
    disabled: 'bg-neutral-50 text-neutral-500 cursor-not-allowed',
    readonly: 'bg-neutral-50 text-neutral-700 cursor-default',
  };

  const getStateClass = () => {
    if (disabled) return stateClasses.disabled;
    if (readonly) return stateClasses.readonly;
    if (error) return stateClasses.error;
    return stateClasses.normal;
  };

  const inputClasses = cn(
    baseClasses,
    sizeClasses[size],
    getStateClass(),
    className
  );

  const labelClasses = cn(
    'block text-sm font-medium text-neutral-700 mb-1 dark:text-neutral-200',
    error && 'text-error-600',
    disabled && 'text-neutral-500 dark:text-neutral-400'
  );
</script>

<div class="space-y-1">
  {#if label}
    <label for={label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined} class={labelClasses}>
      {label}
      {#if required}
        <span class="text-error-500 ml-1">*</span>
      {/if}
    </label>
  {/if}
  
  <input
    id={label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined}
    {type}
    {placeholder}
    {disabled}
    {readonly}
    {required}
    class={inputClasses}
    value={value}
    oninput={(e) => {
      const target = e.target as HTMLInputElement;
      if (target) {
        value = target.value;
      }
    }}
    {...rest}
  />
  
  {#if error && errorMessage}
    <p class="text-sm text-error-600">{errorMessage}</p>
  {/if}
  
  {#if helpText && !error}
    <p class="text-sm text-neutral-500">{helpText}</p>
  {/if}
</div>
