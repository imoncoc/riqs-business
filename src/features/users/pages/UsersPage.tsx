import { BookOpen01Icon, UserMultipleIcon } from '@hugeicons/core-free-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import UserFilters from '@/features/users/components/UserFilters/UserFilters';
import UserStatsBar from '@/features/users/components/UserStatsBar/UserStatsBar';
import { UserTable } from '@/features/users/components/UserTable';
import { useUsersView } from '@/features/users/hooks/useUsersView';
import UsersBusinessPage from '@/features/users/pages/UsersBusinessPage';
import { UserService } from '@/features/users/services/users.service';
import { Tabs } from '@/shared/components';

type UsersTab = 'users' | 'rules';

const UsersPage = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<UsersTab>('users');
  const { data: users = [], isPending, isError } = UserService.useGetUsers();
  const { mutate: updateStatus } = UserService.useUpdateUserStatus();
  const view = useUsersView(users);

  return (
    <div className="flex flex-col gap-6">
      <Tabs
        label={t('APP_USERS.TABS_LABEL')}
        items={[
          { id: 'users', label: t('APP_USERS.TAB_USERS'), icon: UserMultipleIcon },
          { id: 'rules', label: t('APP_USERS.TAB_BUSINESS_RULES'), icon: BookOpen01Icon },
        ]}
        value={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'rules' ? (
        <UsersBusinessPage />
      ) : (
        <>
          <UserFilters
            search={view.search}
            status={view.status}
            onSearchChange={view.changeSearch}
            onStatusChange={view.changeStatus}
            onClearAll={view.clearFilters}
          />

          {isError && <p className="text-sm text-error-main">{t('APP_USERS.LOAD_ERROR')}</p>}

          <UserStatsBar stats={view.stats} />

          <UserTable
            users={view.visibleUsers}
            isLoading={isPending}
            sortDirection={view.sortDirection}
            currentPage={view.currentPage}
            pageCount={view.pageCount}
            onToggleSort={view.toggleSortDirection}
            onPageChange={view.goToPage}
            onStatusChange={(user, isActive) => updateStatus({ id: user.id, isActive })}
          />
        </>
      )}
    </div>
  );
};

export default UsersPage;
