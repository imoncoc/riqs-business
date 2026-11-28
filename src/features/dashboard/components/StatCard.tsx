import type { IconSvgElement } from '@hugeicons/react';
import { Card, HugeIcon } from '@/shared/components';

type StatCardProps = {
  label: string;
  value: number;
  icon: IconSvgElement;
};

const StatCard = ({ label, value, icon }: StatCardProps) => (
  <Card className="flex items-center gap-4">
    <span className="flex size-12 items-center justify-center rounded-md bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-200">
      <HugeIcon icon={icon} size={24} />
    </span>
    <div>
      <p className="text-sm text-text-secondary">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </Card>
);

export default StatCard;
