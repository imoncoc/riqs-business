import type { IconSvgElement } from '@hugeicons/react';
import HugeIcon from '@/shared/components/HugeIcon/HugeIcon';

type EmptyStateProps = {
  icon: IconSvgElement;
  title: string;
  description?: string;
};

const EmptyState = ({ icon, title, description }: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-2 py-10 text-center">
    <span className="flex size-12 items-center justify-center rounded-round bg-brand-50 text-brand-500">
      <HugeIcon icon={icon} size={24} />
    </span>
    <p className="font-semibold text-text-primary">{title}</p>
    {description && <p className="text-sm text-text-secondary">{description}</p>}
  </div>
);

export default EmptyState;
