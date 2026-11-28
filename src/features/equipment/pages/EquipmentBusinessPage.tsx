import businessRulesBn from '@docs/business/equipment-business-rules.bn.md?raw';
import businessRulesEn from '@docs/business/equipment-business-rules.en.md?raw';
import { BusinessRulesView } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';

// The doc files are the single source of truth — edit them and this page follows.
const DOCUMENTS = {
  bn: toBusinessRulesDocument(businessRulesBn),
  en: toBusinessRulesDocument(businessRulesEn),
};

/** Read-only Equipment business rules. Title and subtitle come from the layout header. */
const EquipmentBusinessPage = () => <BusinessRulesView documents={DOCUMENTS} />;

export default EquipmentBusinessPage;
