import businessRulesBn from '@docs/business/interface-manager-business-rules.bn.md?raw';
import businessRulesEn from '@docs/business/interface-manager-business-rules.en.md?raw';
import { BusinessRulesView } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';

// The doc files are the single source of truth — edit them and this page follows.
const DOCUMENTS = {
  bn: toBusinessRulesDocument(businessRulesBn),
  en: toBusinessRulesDocument(businessRulesEn),
};

/** Read-only Interface Manager business rules. Title and subtitle come from the layout header. */
const InterfaceManagerBusinessPage = () => <BusinessRulesView documents={DOCUMENTS} />;

export default InterfaceManagerBusinessPage;
