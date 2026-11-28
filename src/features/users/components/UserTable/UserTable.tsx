import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import { useTranslation } from 'react-i18next';
import LoadingSpinner from '@/app/components/LoadingSpinner';
import type { User } from '@/entity-models/user.model';
import UserTableRow from '@/features/users/components/UserTable/components/UserTableRow';
import type { SortDirection } from '@/features/users/types/user.types';
import { EmptyState, HugeIcon } from '@/shared/components';
import { cn } from '@/shared/utils/cn.utils';

type UserTableProps = {
  users: User[];
  isLoading: boolean;
  sortDirection: SortDirection;
  currentPage: number;
  pageCount: number;
  onToggleSort: () => void;
  onPageChange: (page: number) => void;
  onStatusChange: (user: User, isActive: boolean) => void;
};

const HEADER_CELL = 'px-4 py-3 text-left text-sm font-medium whitespace-nowrap';

const UserTable = ({
  users,
  isLoading,
  sortDirection,
  currentPage,
  pageCount,
  onToggleSort,
  onPageChange,
  onStatusChange,
}: UserTableProps) => {
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden rounded-md border border-border bg-bg-2 shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-3xl border-collapse">
          <thead>
            <tr className="bg-bg-1 text-text-secondary">
              <th
                scope="col"
                aria-sort={sortDirection === 'asc' ? 'ascending' : 'descending'}
                className={HEADER_CELL}
              >
                <button
                  type="button"
                  aria-label={t('APP_USERS.SORT_BY_NAME')}
                  onClick={onToggleSort}
                  className="inline-flex cursor-pointer items-center gap-1 font-medium"
                >
                  {t('APP_USERS.COLUMN_NAME')}
                  <HugeIcon
                    icon={sortDirection === 'asc' ? ArrowUp01Icon : ArrowDown01Icon}
                    size={16}
                  />
                </button>
              </th>
              <th scope="col" className={HEADER_CELL}>
                {t('APP_USERS.COLUMN_UNIT')}
              </th>
              <th scope="col" className={HEADER_CELL}>
                {t('APP_USERS.COLUMN_ROLE')}
              </th>
              <th scope="col" className={HEADER_CELL}>
                {t('APP_USERS.COLUMN_DESIGNATION')}
              </th>
              <th scope="col" className={HEADER_CELL}>
                {t('APP_USERS.COLUMN_LAST_LOGIN')}
              </th>
              <th scope="col" className={HEADER_CELL}>
                {t('APP_USERS.COLUMN_DATE_OF_CREATION')}
              </th>
              <th scope="col" className={HEADER_CELL}>
                {t('APP_USERS.COLUMN_STATUS')}
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <UserTableRow
                key={user.id}
                user={user}
                onStatusChange={(isActive) => onStatusChange(user, isActive)}
              />
            ))}
          </tbody>
        </table>
      </div>

      {isLoading && <LoadingSpinner />}

      {!isLoading && users.length === 0 && (
        <EmptyState
          icon={UserGroupIcon}
          title={t('APP_USERS.EMPTY_TITLE')}
          description={t('APP_USERS.EMPTY_DESCRIPTION')}
        />
      )}

      <div className="flex items-center justify-end gap-2 border-t border-border px-4 py-3">
        <button
          type="button"
          aria-label={t('APP_USERS.PREVIOUS_PAGE')}
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-xxs text-text-secondary transition-colors hover:bg-bg-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <HugeIcon icon={ArrowLeft01Icon} size={18} />
        </button>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            type="button"
            aria-current={page === currentPage ? 'page' : undefined}
            onClick={() => onPageChange(page)}
            className={cn(
              'flex size-8 cursor-pointer items-center justify-center rounded-xxs text-sm font-medium transition-colors',
              page === currentPage
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200'
                : 'text-text-secondary hover:bg-bg-1'
            )}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          aria-label={t('APP_USERS.NEXT_PAGE')}
          disabled={currentPage >= pageCount}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-xxs text-text-secondary transition-colors hover:bg-bg-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <HugeIcon icon={ArrowRight01Icon} size={18} />
        </button>
      </div>
    </div>
  );
};

export default UserTable;
