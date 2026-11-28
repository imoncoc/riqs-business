import { useTranslation } from 'react-i18next';
import Card from '@/shared/components/Card/Card';
import MarkdownDocument from '@/shared/components/MarkdownDocument/MarkdownDocument';
import { useActiveHeading } from '@/shared/hooks/useActiveHeading';
import { cn } from '@/shared/utils/cn.utils';
import type { BusinessRulesDocument } from '@/shared/utils/markdown.utils';

type BusinessRulesViewProps = {
  /** One document per app language. English is the fallback. */
  documents: { en: BusinessRulesDocument; bn: BusinessRulesDocument };
};

/**
 * Read-only business rules: a table of contents that follows the scroll position,
 * and the document in the app's current language.
 */
const BusinessRulesView = ({ documents }: BusinessRulesViewProps) => {
  const { t, i18n } = useTranslation();

  const doc = i18n.language === 'bn' ? documents.bn : documents.en;
  const { activeId, selectHeading } = useActiveHeading(doc.headings.map((h) => h.id));

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <nav aria-label={t('APP.CONTENTS')} className="shrink-0 lg:sticky lg:top-20 lg:w-64">
        <Card className="p-4">
          <p className="mb-2 text-xs font-semibold text-text-secondary">{t('APP.CONTENTS')}</p>
          <ol className="flex flex-col gap-0.5 text-sm">
            {doc.headings.map((heading) => {
              const isActive = heading.id === activeId;
              return (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => selectHeading(heading.id)}
                    className={cn(
                      'block rounded-xxs border-l-2 px-2 py-1 transition-colors',
                      isActive
                        ? 'border-brand-500 bg-brand-50 font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-200'
                        : 'border-transparent text-text-secondary hover:bg-bg-1 hover:text-text-primary'
                    )}
                  >
                    {heading.title}
                  </a>
                </li>
              );
            })}
          </ol>
        </Card>
      </nav>

      <Card className="min-w-0 flex-1">
        <MarkdownDocument markdown={doc.content} />
      </Card>
    </div>
  );
};

export default BusinessRulesView;
