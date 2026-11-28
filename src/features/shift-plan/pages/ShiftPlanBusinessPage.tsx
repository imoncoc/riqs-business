import businessRulesBn from '@docs/business/shift-plan-business-rules.bn.md?raw';
import businessRulesEn from '@docs/business/shift-plan-business-rules.en.md?raw';
import { BusinessRulesView } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';

// The doc files are the single source of truth — edit them and this page follows.
const DOCUMENTS = {
  bn: toBusinessRulesDocument(businessRulesBn),
  en: toBusinessRulesDocument(businessRulesEn),
};

/** Read-only Shift Plan (Day Planner) business rules. Title and subtitle come from the layout header. */
const ShiftPlanBusinessPage = () => <BusinessRulesView documents={DOCUMENTS} />;

export default ShiftPlanBusinessPage;
