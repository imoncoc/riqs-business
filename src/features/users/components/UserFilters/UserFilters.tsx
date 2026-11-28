import { Cancel01Icon, FilterHorizontalIcon, Search01Icon } from '@hugeicons/core-free-icons';
import { useTranslation } from 'react-i18next';
import type { UserStatusFilter } from '@/features/users/types/user.types';
import { HugeIcon } from '@/shared/components';
import { useDisclosure } from '@/shared/hooks/useDisclosure';
import { cn } from '@/shared/utils/cn.utils';

const STATUS_OPTIONS: { value: UserStatusFilter; labelKey: string }[] = [
  { value: 'active', labelKey: 'APP_USERS.STATUS_ACTIVE' },
  { value: 'inactive', labelKey: 'APP_USERS.STATUS_INACTIVE' },
];

type UserFiltersProps = {
  search: string;
  status: UserStatusFilter | null;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: UserStatusFilter | null) => void;
  onClearAll: () => void;
};

const UserFilters = ({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onClearAll,
}: UserFiltersProps) => {
  const { t } = useTranslation();
  const { isOpen, close, toggle } = useDisclosure();

  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex w-full max-w-sm items-center">
        <span className="pointer-events-none absolute left-3 text-text-disabled">
          <HugeIcon icon={Search01Icon} size={18} />
        </span>
        <input
          type="search"
          value={search}
          placeholder={t('APP_USERS.SEARCH_PLACEHOLDER')}
          aria-label={t('APP_USERS.SEARCH_PLACEHOLDER')}
          onChange={(event) => onSearchChange(event.target.value)}
          className="h-10 w-full rounded-round border border-border bg-bg-2 pr-12 pl-10 text-sm text-text-primary placeholder:text-text-disabled focus:border-brand-500 focus:outline-none"
        />

        <div className="absolute right-2">
          <button
            type="button"
            aria-label={t('APP_USERS.FILTER')}
            aria-haspopup="menu"
            aria-expanded={isOpen}
            onClick={toggle}
            className="relative flex size-7 cursor-pointer items-center justify-center rounded-round text-text-secondary transition-colors hover:bg-bg-1"
          >
            <HugeIcon icon={FilterHorizontalIcon} size={18} />
            {status && (
              <span className="absolute top-0 right-0 size-2 rounded-round bg-brand-500" />
            )}
          </button>

          {isOpen && (
            <>
              <button
                type="button"
                aria-label={t('APP.CLOSE')}
                className="fixed inset-0 z-40 cursor-default"
                onClick={close}
              />
              <div
                role="menu"
                className="absolute right-0 z-50 mt-2 w-48 rounded-xxs border border-border bg-bg-2 p-2 shadow-dropdown"
              >
                <p className="px-2 py-1 text-xs font-semibold text-text-secondary">
                  {t('APP_USERS.FILTER_STATUS')}
                </p>
                {STATUS_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={status === option.value}
                    onClick={() => {
                      onStatusChange(status === option.value ? null : option.value);
                      close();
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center rounded-xxs px-2 py-2 text-sm transition-colors hover:bg-bg-1',
                      status === option.value && 'bg-brand-50 text-brand-700 dark:bg-brand-900/40'
                    )}
                  >
                    {t(option.labelKey)}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {status && (
        <div className="flex items-center gap-3 text-sm">
          <span className="flex items-center gap-2 text-text-secondary">
            {t('APP_USERS.FILTER_STATUS')}
            <span className="flex items-center gap-1 rounded-xxs bg-bg-2 py-1 pr-1 pl-2 font-medium text-text-primary shadow-card">
              {t(`APP_USERS.STATUS_${status.toUpperCase()}`)}
              <button
                type="button"
                aria-label={t('APP_USERS.REMOVE_FILTER')}
                onClick={() => onStatusChange(null)}
                className="flex cursor-pointer items-center rounded-round p-0.5 text-text-secondary hover:bg-bg-1"
              >
                <HugeIcon icon={Cancel01Icon} size={14} />
              </button>
            </span>
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="cursor-pointer font-medium text-error-main hover:underline"
          >
            {t('APP_USERS.CLEAR_ALL')}
          </button>
        </div>
      )}
    </div>
  );
};

export default UserFilters;
