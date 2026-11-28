import type { IconSvgElement } from '@hugeicons/react';
import HugeIcon from '@/shared/components/HugeIcon/HugeIcon';
import { cn } from '@/shared/utils/cn.utils';

type TabItem<T extends string> = {
  id: T;
  label: string;
  icon?: IconSvgElement;
};

type TabsProps<T extends string> = {
  items: readonly TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  /** Accessible name of the tab list. */
  label: string;
  className?: string;
};

/** Segmented tab bar. Scrolls sideways on narrow screens instead of wrapping. */
const Tabs = <T extends string>({ items, value, onChange, label, className }: TabsProps<T>) => (
  <div
    role="tablist"
    aria-label={label}
    className={cn(
      'flex max-w-full gap-1 self-start overflow-x-auto rounded-md border border-border bg-bg-2 p-1 shadow-card',
      className
    )}
  >
    {items.map((item) => {
      const isActive = item.id === value;
      return (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => onChange(item.id)}
          className={cn(
            'inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xxs px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
            isActive
              ? 'bg-brand-500 text-white shadow-card'
              : 'text-text-secondary hover:bg-bg-1 hover:text-text-primary'
          )}
        >
          {item.icon && <HugeIcon icon={item.icon} size={18} />}
          {item.label}
        </button>
      );
    })}
  </div>
);

export default Tabs;
