import businessRulesBn from '@docs/business/open-items-business-rules.bn.md?raw';
import businessRulesEn from '@docs/business/open-items-business-rules.en.md?raw';
import { BusinessRulesView } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';

// The doc files are the single source of truth — edit them and this page follows.
const DOCUMENTS = {
  bn: toBusinessRulesDocument(businessRulesBn),
  en: toBusinessRulesDocument(businessRulesEn),
};

/** Read-only Open Items (ToDos) business rules. Title and subtitle come from the layout header. */
const OpenItemsBusinessPage = () => <BusinessRulesView documents={DOCUMENTS} />;

export default OpenItemsBusinessPage;
