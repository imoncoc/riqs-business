import {
  Alert02Icon,
  CustomerSupportIcon,
  Idea01Icon,
  InformationCircleIcon,
  Message01Icon,
  ShieldKeyIcon,
  Wrench01Icon,
} from '@hugeicons/core-free-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n/i18n';
import cirsBn from '@docs/business/reporting-cirs-business-rules.bn.md?raw';
import cirsEn from '@docs/business/reporting-cirs-business-rules.en.md?raw';
import complaintsBn from '@docs/business/reporting-complaints-business-rules.bn.md?raw';
import complaintsEn from '@docs/business/reporting-complaints-business-rules.en.md?raw';
import feedbackBn from '@docs/business/reporting-employee-feedback-business-rules.bn.md?raw';
import feedbackEn from '@docs/business/reporting-employee-feedback-business-rules.en.md?raw';
import faultsBn from '@docs/business/reporting-faults-business-rules.bn.md?raw';
import faultsEn from '@docs/business/reporting-faults-business-rules.en.md?raw';
import hintsBn from '@docs/business/reporting-hints-business-rules.bn.md?raw';
import hintsEn from '@docs/business/reporting-hints-business-rules.en.md?raw';
import ideasBn from '@docs/business/reporting-ideas-business-rules.bn.md?raw';
import ideasEn from '@docs/business/reporting-ideas-business-rules.en.md?raw';
import overviewBn from '@docs/business/reporting-business-rules.bn.md?raw';
import overviewEn from '@docs/business/reporting-business-rules.en.md?raw';
import { BusinessRulesView, Tabs } from '@/shared/components';
import { toBusinessRulesDocument } from '@/shared/utils/markdown.utils';

type ReportingTab = 'overview' | 'cirs' | 'complaints' | 'ideas' | 'feedback' | 'faults' | 'hints';

// The doc files are the single source of truth — edit them and this page follows.
const TABS = [
  {
    // Rules shared by all six report types (KB: Incident Reports overview).
    id: 'overview',
    icon: InformationCircleIcon,
    labelKey: 'APP_REPORTING.TAB_OVERVIEW',
    documents: {
      bn: toBusinessRulesDocument(overviewBn),
      en: toBusinessRulesDocument(overviewEn),
    },
  },
  {
    id: 'cirs',
    icon: Alert02Icon,
    labelKey: 'APP_REPORTING.TAB_CIRS',
    documents: { bn: toBusinessRulesDocument(cirsBn), en: toBusinessRulesDocument(cirsEn) },
  },
  {
    id: 'complaints',
    icon: CustomerSupportIcon,
    labelKey: 'APP_REPORTING.TAB_COMPLAINTS',
    documents: {
      bn: toBusinessRulesDocument(complaintsBn),
      en: toBusinessRulesDocument(complaintsEn),
    },
  },
  {
    id: 'ideas',
    icon: Idea01Icon,
    labelKey: 'APP_REPORTING.TAB_IDEAS',
    documents: { bn: toBusinessRulesDocument(ideasBn), en: toBusinessRulesDocument(ideasEn) },
  },
  {
    id: 'feedback',
    icon: Message01Icon,
    labelKey: 'APP_REPORTING.TAB_FEEDBACK',
    documents: {
      bn: toBusinessRulesDocument(feedbackBn),
      en: toBusinessRulesDocument(feedbackEn),
    },
  },
  {
    id: 'faults',
    icon: Wrench01Icon,
    labelKey: 'APP_REPORTING.TAB_FAULTS',
    documents: { bn: toBusinessRulesDocument(faultsBn), en: toBusinessRulesDocument(faultsEn) },
  },
  {
    id: 'hints',
    icon: ShieldKeyIcon,
    labelKey: 'APP_REPORTING.TAB_HINTS',
    documents: { bn: toBusinessRulesDocument(hintsBn), en: toBusinessRulesDocument(hintsEn) },
  },
] as const;

/** Read-only Reporting business rules: the shared rules first, then one tab per report type. */
const ReportingBusinessPage = () => {
  const { t } = useTranslation();
  // Tab names stay in English in every language, like the sidebar.
  const tabLabel = i18n.getFixedT('en');
  const [activeTab, setActiveTab] = useState<ReportingTab>('overview');
  const active = TABS.find((tab) => tab.id === activeTab) ?? TABS[0];

  return (
    <div className="flex flex-col gap-6">
      <Tabs
        label={t('APP_REPORTING.TABS_LABEL')}
        items={TABS.map((tab) => ({ id: tab.id, icon: tab.icon, label: tabLabel(tab.labelKey) }))}
        value={activeTab}
        onChange={setActiveTab}
      />

      <BusinessRulesView key={active.id} documents={active.documents} />
    </div>
  );
};

export default ReportingBusinessPage;
