import { ArrowDown01Icon } from '@hugeicons/core-free-icons';
import { useTranslation } from 'react-i18next';
import { HugeIcon } from '@/shared/components';
import { useDisclosure } from '@/shared/hooks/useDisclosure';
import { cn } from '@/shared/utils/cn.utils';
import { useConfigStore, type AppLanguage } from '@/state/store/config/config.store';

const LANGUAGE_OPTIONS: { value: AppLanguage; flag: string; label: string }[] = [
  { value: 'en', flag: '🇬🇧', label: 'English' },
  { value: 'bn', flag: '🇧🇩', label: 'বাংলা' },
];

const LanguageSelect = () => {
  const { t } = useTranslation();
  const { isOpen, close, toggle } = useDisclosure();
  const language = useConfigStore((state) => state.language);
  const setLanguage = useConfigStore((state) => state.setLanguage);

  const current = LANGUAGE_OPTIONS.find((option) => option.value === language);

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t('APP.SWITCH_LANGUAGE')}
        onClick={toggle}
        className="flex h-9 cursor-pointer items-center gap-2 rounded-xxs border border-border bg-bg-2 px-3 text-sm font-medium transition-colors hover:bg-bg-1"
      >
        <span aria-hidden>{current?.flag}</span>
        <span className="hidden sm:inline">{current?.label}</span>
        <HugeIcon icon={ArrowDown01Icon} size={16} />
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label={t('APP.CLOSE')}
            className="fixed inset-0 z-40 cursor-default"
            onClick={close}
          />
          <ul
            role="listbox"
            className="absolute right-0 z-50 mt-1 w-40 rounded-xxs border border-border bg-bg-2 p-1 shadow-dropdown"
          >
            {LANGUAGE_OPTIONS.map((option) => (
              <li key={option.value} role="option" aria-selected={option.value === language}>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage(option.value);
                    close();
                  }}
                  className={cn(
                    'flex w-full cursor-pointer items-center gap-2 rounded-xxs px-3 py-2 text-sm transition-colors hover:bg-bg-1',
                    option.value === language && 'bg-brand-50 text-brand-700 dark:bg-brand-900/40'
                  )}
                >
                  <span aria-hidden>{option.flag}</span>
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default LanguageSelect;
