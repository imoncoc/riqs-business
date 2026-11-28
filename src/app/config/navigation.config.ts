import {
  AiMagicIcon,
  AlertCircleIcon,
  BookOpen01Icon,
  Book02Icon,
  Building03Icon,
  Calendar03Icon,
  CheckListIcon,
  ClipboardIcon,
  Compass01Icon,
  ComputerIcon,
  DashboardSquare01Icon,
  Download01Icon,
  File01Icon,
  Dollar01Icon,
  Flag01Icon,
  HierarchySquare01Icon,
  Idea01Icon,
  InformationCircleIcon,
  Layout01Icon,
  Mortarboard02Icon,
  Settings01Icon,
  Settings02Icon,
  Shield01Icon,
  StickyNote01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import type { IconSvgElement } from '@hugeicons/react';
import { ROUTE_PATHS } from '@/app/router/routes/route-paths';

export interface NavigationItem {
  path: string;
  labelKey: string;
  icon: IconSvgElement;
  /** Header title, when it differs from the sidebar label. */
  titleKey?: string;
  /** Shown under the page title in the header. */
  subtitleKey?: string;
  /** Count bubble shown next to the label (static until a backend exists). */
  badge?: number;
}

export interface NavigationSection {
  /** Small grey heading above the group. Omit for groups without a heading. */
  titleKey?: string;
  items: NavigationItem[];
}

export const NAVIGATION_SECTIONS: NavigationSection[] = [
  {
    titleKey: 'NAV.SECTION_ORGANIZATIONAL_TOOLS',
    items: [
      {
        path: ROUTE_PATHS.dashboard,
        labelKey: 'NAV.DASHBOARD',
        icon: DashboardSquare01Icon,
        subtitleKey: 'APP_DASHBOARD.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.dayPlanner,
        labelKey: 'NAV.DAY_PLANNER',
        icon: Calendar03Icon,
        subtitleKey: 'APP_SHIFT_PLAN.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.monitor,
        labelKey: 'NAV.MONITOR',
        icon: ComputerIcon,
        subtitleKey: 'APP_MONITOR.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.guide,
        labelKey: 'NAV.GUIDE',
        icon: BookOpen01Icon,
        subtitleKey: 'APP_PROCESS_GUIDE.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.tasks,
        labelKey: 'NAV.TODOS',
        icon: CheckListIcon,
        subtitleKey: 'APP_OPEN_ITEMS.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.training,
        labelKey: 'NAV.TRAINING',
        icon: Mortarboard02Icon,
        subtitleKey: 'APP_TRAINING.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.configurator,
        labelKey: 'NAV.CONFIGURATOR',
        icon: Settings02Icon,
        subtitleKey: 'APP_CONFIGURATOR.SUBTITLE',
      },
    ],
  },
  {
    titleKey: 'NAV.SECTION_OPERATIONS',
    items: [
      {
        path: ROUTE_PATHS.workflowNavi,
        labelKey: 'NAV.WORKFLOW_NAVI',
        icon: Compass01Icon,
        subtitleKey: 'APP_COCKPIT.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.reporting,
        labelKey: 'NAV.REPORTING',
        icon: Flag01Icon,
        subtitleKey: 'APP_REPORTING.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.equipment,
        labelKey: 'NAV.EQUIPMENT',
        icon: Settings01Icon,
        subtitleKey: 'APP_EQUIPMENT.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.riskManagement,
        labelKey: 'NAV.RISK_MANAGEMENT',
        icon: AlertCircleIcon,
        subtitleKey: 'APP_RISK_MANAGEMENT.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.surveys,
        labelKey: 'NAV.SURVEYS',
        icon: ClipboardIcon,
        badge: 11,
        subtitleKey: 'APP_SURVEYS.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.riqsPedia,
        labelKey: 'NAV.RIQS_PEDIA',
        icon: Idea01Icon,
        subtitleKey: 'APP_RIQS_PEDIA.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.interactiveDocuments,
        labelKey: 'NAV.INTERACTIVE_DOCUMENTS',
        icon: File01Icon,
        subtitleKey: 'APP_INTERACTIVE_DOCUMENTS.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.aiFeatures,
        labelKey: 'NAV.AI_FEATURES',
        icon: AiMagicIcon,
        subtitleKey: 'APP_AI_FEATURES.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.downloads,
        labelKey: 'NAV.DOWNLOADS',
        icon: Download01Icon,
        subtitleKey: 'APP_REPORTS_DOWNLOADS.SUBTITLE',
      },
    ],
  },
  {
    // Organisation-level administration. No heading in the reference UI.
    items: [
      {
        path: ROUTE_PATHS.organization,
        labelKey: 'NAV.ORGANIZATION',
        icon: Building03Icon,
        titleKey: 'NAV.ORGANIZATION',
        subtitleKey: 'APP_ORGANISATION_UNITS.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.units,
        labelKey: 'NAV.UNITS',
        icon: Layout01Icon,
        subtitleKey: 'APP_ORGANISATION_UNITS.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.organizationUsers,
        labelKey: 'NAV.USERS',
        icon: UserGroupIcon,
        titleKey: 'APP_USERS.TITLE',
        subtitleKey: 'APP_USERS.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.organisationStructure,
        labelKey: 'NAV.ORGANISATION_STRUCTURE',
        icon: HierarchySquare01Icon,
        subtitleKey: 'APP_ORGANISATION_STRUCTURE.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.rolesPermissions,
        labelKey: 'NAV.ROLES_PERMISSIONS',
        icon: Shield01Icon,
        subtitleKey: 'APP_ROLES_PERMISSIONS.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.handbook,
        labelKey: 'NAV.HANDBOOK',
        icon: Book02Icon,
        subtitleKey: 'APP_HANDBOOK.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.riqsIt,
        labelKey: 'NAV.RIQS_IT',
        icon: StickyNote01Icon,
        subtitleKey: 'APP_RIQS_IT.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.priceConfig,
        labelKey: 'NAV.PRICE_CONFIG',
        icon: Dollar01Icon,
        subtitleKey: 'APP_SUBSCRIPTION_BILLING.SUBTITLE',
      },
      {
        path: ROUTE_PATHS.interfaceManager,
        labelKey: 'NAV.INTERFACE_MANAGER',
        icon: Layout01Icon,
        subtitleKey: 'APP_INTERFACE_MANAGER.SUBTITLE',
      },
      { path: ROUTE_PATHS.about, labelKey: 'NAV.ABOUT', icon: InformationCircleIcon },
    ],
  },
];

/** Pinned to the bottom of the sidebar. */
export const NAVIGATION_FOOTER_ITEMS: NavigationItem[] = [
  {
    path: ROUTE_PATHS.users,
    labelKey: 'NAV.MY_UNIT',
    icon: UserGroupIcon,
    titleKey: 'APP_USERS.TITLE',
    subtitleKey: 'APP_USERS.SUBTITLE',
  },
];

export const NAVIGATION_ITEMS: NavigationItem[] = [
  ...NAVIGATION_SECTIONS.flatMap((section) => section.items),
  ...NAVIGATION_FOOTER_ITEMS,
];
