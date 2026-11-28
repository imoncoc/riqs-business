import type { ButtonHTMLAttributes, Ref } from 'react';
import { cn } from '@/shared/utils/cn.utils';

// SECTION A — static class maps
const INTENT_CLASSES = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  secondary: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
  tertiary: 'bg-bg-1 text-text-primary hover:bg-border',
  outlined: 'border border-border bg-transparent text-text-primary hover:bg-bg-1',
  ghost: 'bg-transparent text-text-secondary hover:bg-bg-1 hover:text-text-primary',
  error: 'bg-error-main text-white hover:opacity-90',
  'error-soft': 'bg-error-surface text-error-main hover:opacity-90',
} as const;

const SIZE_CLASSES = {
  extraSmall: 'h-7 px-2 text-xs gap-1',
  small: 'h-8 px-3 text-sm gap-1.5',
  medium: 'h-9 px-4 text-sm gap-2',
  large: 'h-10 px-5 text-base gap-2',
} as const;

// SECTION C — types
type ButtonIntent = keyof typeof INTENT_CLASSES;
type ButtonSize = keyof typeof SIZE_CLASSES;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  intent?: ButtonIntent;
  size?: ButtonSize;
  ref?: Ref<HTMLButtonElement>;
};

const Button = ({
  intent = 'primary',
  size = 'medium',
  type = 'button',
  className,
  ref,
  ...props
}: ButtonProps) => (
  <button
    ref={ref}
    type={type}
    className={cn(
      'inline-flex cursor-pointer items-center justify-center rounded-xxs font-semibold transition-colors',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
      'disabled:cursor-not-allowed disabled:opacity-50',
      INTENT_CLASSES[intent],
      SIZE_CLASSES[size],
      className
    )}
    {...props}
  />
);

export default Button;
