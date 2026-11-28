import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/utils/cn.utils';

type CardProps = HTMLAttributes<HTMLDivElement>;

const Card = ({ className, ...props }: CardProps) => (
  <div
    className={cn('rounded-md border border-border bg-bg-2 p-6 shadow-card', className)}
    {...props}
  />
);

export default Card;
