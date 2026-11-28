import overviewBn from '@docs/business/overview-business-rules.bn.md?raw';
import overviewEn from '@docs/business/overview-business-rules.en.md?raw';
import { CheckmarkCircle02Icon, CircleIcon, Task01Icon } from '@hugeicons/core-free-icons';
import { useTranslation } from 'react-i18next';
import StatCard from '@/features/dashboard/components/StatCard';
import { getTaskStats } from '@/features/dashboard/utils/task-stats.utils';
import { TaskService } from '@/features/tasks/services/tasks.service';
import { BusinessRulesView } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';
import { useClientStore } from '@/state/store/client/client.store';

// What is RIQS, getting started, all modules, glossary, how-to, downloads, decisions, contributing.
// The doc files are the single source of truth — edit them and the dashboard follows.
const OVERVIEW_DOCUMENTS = {
  bn: toBusinessRulesDocument(overviewBn),
  en: toBusinessRulesDocument(overviewEn),
};

const DashboardPage = () => {
  const { t } = useTranslation();
  const displayName = useClientStore((state) => state.displayName);

  const { data: tasks = [] } = TaskService.useGetTasks();
  const stats = getTaskStats(tasks);

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-text-secondary">
        {t('APP_DASHBOARD.WELCOME', { name: displayName })}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label={t('APP_DASHBOARD.TOTAL_TASKS')} value={stats.total} icon={Task01Icon} />
        <StatCard label={t('APP_DASHBOARD.OPEN_TASKS')} value={stats.open} icon={CircleIcon} />
        <StatCard
          label={t('APP_DASHBOARD.DONE_TASKS')}
          value={stats.done}
          icon={CheckmarkCircle02Icon}
        />
      </div>
      <BusinessRulesView documents={OVERVIEW_DOCUMENTS} />
    </div>
  );
};

export default DashboardPage;
