import { useTranslation } from 'react-i18next';
import type { UserStats } from '@/features/users/types/user.types';

type UserStatsBarProps = {
  stats: UserStats;
};

const UserStatsBar = ({ stats }: UserStatsBarProps) => {
  const { t } = useTranslation();

  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-4">
      <div>
        <dd className="text-2xl font-bold">{stats.total}</dd>
        <dt className="text-sm text-text-secondary">{t('APP_USERS.TOTAL_USERS')}</dt>
      </div>
      <div>
        <dd className="text-2xl font-bold">{stats.fullTimeEquivalent}%</dd>
        <dt className="text-sm text-text-secondary">{t('APP_USERS.FULL_TIME_EQUIVALENT')}</dt>
      </div>
    </dl>
  );
};

export default UserStatsBar;
