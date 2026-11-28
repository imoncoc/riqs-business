import { useTranslation } from 'react-i18next';

const LoadingSpinner = () => {
  const { t } = useTranslation();

  return (
    <div role="status" className="flex items-center justify-center py-16">
      <span className="size-8 animate-spin rounded-round border-4 border-brand-100 border-t-brand-500" />
      <span className="sr-only">{t('APP.LOADING')}</span>
    </div>
  );
};

export default LoadingSpinner;
