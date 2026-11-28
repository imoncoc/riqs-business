import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/router/routes/route-paths';

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-3 py-20 text-center">
      <p className="text-5xl font-bold text-brand-500">404</p>
      <h1 className="text-xl font-semibold">{t('APP.NOT_FOUND_TITLE')}</h1>
      <Link to={ROUTE_PATHS.dashboard} className="text-sm font-medium text-brand-600 underline">
        {t('APP.NOT_FOUND_LINK')}
      </Link>
    </div>
  );
};

export default NotFoundPage;
