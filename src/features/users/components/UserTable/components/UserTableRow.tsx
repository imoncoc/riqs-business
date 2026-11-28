import { useTranslation } from 'react-i18next';
import type { User } from '@/entity-models/user.model';
import { ROLE_LABEL_KEYS } from '@/features/users/constants/user-table.constants';
import { formatUserDate } from '@/features/users/utils/users.utils';
import { Avatar, Switch } from '@/shared/components';

type UserTableRowProps = {
  user: User;
  onStatusChange: (isActive: boolean) => void;
};

const CELL = 'px-4 py-3 text-sm whitespace-nowrap';

const UserTableRow = ({ user, onStatusChange }: UserTableRowProps) => {
  const { t } = useTranslation();

  return (
    <tr className="border-t border-border">
      <td className={CELL}>
        <div className="flex items-center gap-3">
          <Avatar name={user.name} />
          <div className="min-w-0">
            <p className="font-medium text-text-primary">{user.name}</p>
            <p className="max-w-48 truncate text-xs text-text-secondary">{user.email}</p>
          </div>
        </div>
      </td>
      <td className={CELL}>
        <div className="flex items-center gap-2">
          <Avatar name={user.unit} size="small" className="size-6 text-xs" />
          {user.unit}
        </div>
      </td>
      <td className={CELL}>{t(ROLE_LABEL_KEYS[user.role])}</td>
      <td className={CELL}>{user.designation ?? '—'}</td>
      <td className={CELL}>{formatUserDate(user.lastLogin)}</td>
      <td className={CELL}>{formatUserDate(user.createdAt)}</td>
      <td className={CELL}>
        <Switch
          checked={user.isActive}
          onCheckedChange={onStatusChange}
          aria-label={t('APP_USERS.TOGGLE_STATUS', { name: user.name })}
        />
      </td>
    </tr>
  );
};

export default UserTableRow;
