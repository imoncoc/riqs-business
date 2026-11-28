import { cn } from '@/shared/utils/cn.utils';

const SIZE_CLASSES = {
  small: 'size-8 text-sm',
  medium: 'size-10 text-base',
} as const;

type AvatarProps = {
  name: string;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
};

/** Round placeholder avatar showing the first letter of a name. */
const Avatar = ({ name, size = 'small', className }: AvatarProps) => (
  <span
    aria-hidden
    className={cn(
      'inline-flex shrink-0 items-center justify-center rounded-round bg-brand-100 font-semibold text-brand-700 uppercase',
      'dark:bg-brand-900/60 dark:text-brand-200',
      SIZE_CLASSES[size],
      className
    )}
  >
    {name.trim().charAt(0)}
  </span>
);

export default Avatar;
