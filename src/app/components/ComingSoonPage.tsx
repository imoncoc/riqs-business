import { Clock01Icon } from '@hugeicons/core-free-icons';
import { useTranslation } from 'react-i18next';
import { Card, EmptyState } from '@/shared/components';

const ComingSoonPage = () => {
  const { t } = useTranslation();

  return (
    <Card>
      <EmptyState
        icon={Clock01Icon}
        title={t('APP.COMING_SOON_TITLE')}
        description={t('APP.COMING_SOON_DESCRIPTION')}
      />
    </Card>
  );
};

export default ComingSoonPage;
