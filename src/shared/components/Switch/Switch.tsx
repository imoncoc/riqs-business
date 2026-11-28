import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn.utils';

type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role'> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

/** Accessible on/off toggle. */
const Switch = ({ checked, onCheckedChange, className, disabled, ...props }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    disabled={disabled}
    onClick={() => onCheckedChange(!checked)}
    className={cn(
      'relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-round border border-border transition-colors',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
      'disabled:cursor-not-allowed disabled:opacity-50',
      checked ? 'border-brand-500 bg-brand-500' : 'bg-bg-1',
      className
    )}
    {...props}
  >
    <span
      className={cn(
        'inline-block size-3.5 rounded-round shadow-card transition-transform',
        checked ? 'translate-x-4.5 bg-white' : 'translate-x-0.5 bg-text-disabled'
      )}
    />
  </button>
);

export default Switch;
