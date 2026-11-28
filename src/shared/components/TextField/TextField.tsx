import { useId, type InputHTMLAttributes, type Ref } from 'react';
import { cn } from '@/shared/utils/cn.utils';

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helperText?: string;
  ref?: Ref<HTMLInputElement>;
};

/** Filled text input. Works with React Hook Form's `register()` (ref is a regular prop in React 19). */
const TextField = ({ label, error, helperText, className, id, ref, ...props }: TextFieldProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? helperText;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          'h-10 rounded-xxs border border-transparent bg-bg-1 px-3 text-sm text-text-primary',
          'placeholder:text-text-disabled focus:border-brand-500 focus:bg-bg-2 focus:outline-none',
          error && 'border-error-main',
          className
        )}
        {...props}
      />
      {message && (
        <p
          id={messageId}
          className={cn('text-xs', error ? 'text-error-main' : 'text-text-secondary')}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default TextField;
