import businessRulesBn from '@docs/business/users-business-rules.bn.md?raw';
import businessRulesEn from '@docs/business/users-business-rules.en.md?raw';
import { BusinessRulesView } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';

// The doc files are the single source of truth — edit them and this page follows.
const DOCUMENTS = {
  bn: toBusinessRulesDocument(businessRulesBn),
  en: toBusinessRulesDocument(businessRulesEn),
};

/** Read-only Users business rules, shown in the "Business rules" tab of the Users page. */
const UsersBusinessPage = () => <BusinessRulesView documents={DOCUMENTS} />;

export default UsersBusinessPage;
