import { HelpCircleIcon, Message01Icon } from '@hugeicons/core-free-icons';
import { useTranslation } from 'react-i18next';
import { HugeIcon } from '@/shared/components';

/** Fixed bottom-right helper buttons (assistant and help). Visual only until the features exist. */
const FloatingActions = () => {
  const { t } = useTranslation();

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3">
      <button
        type="button"
        aria-label={t('APP.ASSISTANT')}
        className="pointer-events-auto flex size-10 cursor-pointer items-center justify-center rounded-round bg-success-main text-white shadow-dropdown transition-opacity hover:opacity-90"
      >
        <HugeIcon icon={Message01Icon} size={20} />
      </button>
      <button
        type="button"
        aria-label={t('APP.HELP')}
        className="pointer-events-auto flex size-7 cursor-pointer items-center justify-center rounded-round text-text-secondary transition-colors hover:bg-bg-1 hover:text-text-primary"
      >
        <HugeIcon icon={HelpCircleIcon} size={18} />
      </button>
    </div>
  );
};

export default FloatingActions;
