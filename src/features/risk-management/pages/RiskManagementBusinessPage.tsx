import businessRulesBn from '@docs/business/risk-management-business-rules.bn.md?raw';
import businessRulesEn from '@docs/business/risk-management-business-rules.en.md?raw';
import { BusinessRulesView } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';

// The doc files are the single source of truth — edit them and this page follows.
const DOCUMENTS = {
  bn: toBusinessRulesDocument(businessRulesBn),
  en: toBusinessRulesDocument(businessRulesEn),
};

/** Read-only Risk Management business rules. Title and subtitle come from the layout header. */
const RiskManagementBusinessPage = () => <BusinessRulesView documents={DOCUMENTS} />;

export default RiskManagementBusinessPage;
