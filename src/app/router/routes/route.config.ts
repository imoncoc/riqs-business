import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import { ROUTE_PATHS } from '@/app/router/routes/route-paths';

export interface AppRoute {
  path: string;
  component: LazyExoticComponent<ComponentType>;
}

const ComingSoonPage = lazy(() => import('@/app/components/ComingSoonPage'));
const UsersPage = lazy(() => import('@/features/users/pages/UsersPage'));

/** Sidebar modules that have no feature yet — they render a "coming soon" page. */
const PLACEHOLDER_PATHS = [ROUTE_PATHS.about];

/** Routes rendered inside the main layout. Pages are always lazy-loaded. */
export const layoutRoutes: AppRoute[] = [
  {
    path: ROUTE_PATHS.dashboard,
    component: lazy(() => import('@/features/dashboard/pages/DashboardPage')),
  },
  {
    path: ROUTE_PATHS.tasks,
    component: lazy(() => import('@/features/open-items/pages/OpenItemsBusinessPage')),
  },
  {
    path: ROUTE_PATHS.workflowNavi,
    component: lazy(() => import('@/features/cockpit/pages/CockpitBusinessPage')),
  },
  {
    path: ROUTE_PATHS.dayPlanner,
    component: lazy(() => import('@/features/shift-plan/pages/ShiftPlanBusinessPage')),
  },
  {
    path: ROUTE_PATHS.training,
    component: lazy(() => import('@/features/training/pages/TrainingBusinessPage')),
  },
  {
    path: ROUTE_PATHS.surveys,
    component: lazy(() => import('@/features/surveys/pages/SurveysBusinessPage')),
  },
  {
    path: ROUTE_PATHS.equipment,
    component: lazy(() => import('@/features/equipment/pages/EquipmentBusinessPage')),
  },
  {
    path: ROUTE_PATHS.riskManagement,
    component: lazy(() => import('@/features/risk-management/pages/RiskManagementBusinessPage')),
  },
  {
    path: ROUTE_PATHS.reporting,
    component: lazy(() => import('@/features/reporting/pages/ReportingBusinessPage')),
  },
  {
    path: ROUTE_PATHS.guide,
    component: lazy(() => import('@/features/process-guide/pages/ProcessGuideBusinessPage')),
  },
  {
    path: ROUTE_PATHS.monitor,
    component: lazy(() => import('@/features/monitor/pages/MonitorBusinessPage')),
  },
  {
    path: ROUTE_PATHS.riqsIt,
    component: lazy(() => import('@/features/riqs-it/pages/RiqsItBusinessPage')),
  },
  {
    path: ROUTE_PATHS.interfaceManager,
    component: lazy(
      () => import('@/features/interface-manager/pages/InterfaceManagerBusinessPage')
    ),
  },
  {
    path: ROUTE_PATHS.riqsPedia,
    component: lazy(() => import('@/features/riqs-pedia/pages/RiqsPediaBusinessPage')),
  },
  {
    path: ROUTE_PATHS.organization,
    component: lazy(
      () => import('@/features/organisation-units/pages/OrganisationUnitsBusinessPage')
    ),
  },
  {
    path: ROUTE_PATHS.units,
    component: lazy(
      () => import('@/features/organisation-units/pages/OrganisationUnitsBusinessPage')
    ),
  },
  {
    path: ROUTE_PATHS.configurator,
    component: lazy(() => import('@/features/configurator/pages/ConfiguratorBusinessPage')),
  },
  {
    path: ROUTE_PATHS.handbook,
    component: lazy(() => import('@/features/handbook/pages/HandbookBusinessPage')),
  },
  {
    path: ROUTE_PATHS.downloads,
    component: lazy(
      () => import('@/features/reports-downloads/pages/ReportsDownloadsBusinessPage')
    ),
  },
  {
    path: ROUTE_PATHS.priceConfig,
    component: lazy(
      () => import('@/features/subscription-billing/pages/SubscriptionBillingBusinessPage')
    ),
  },
  {
    path: ROUTE_PATHS.interactiveDocuments,
    component: lazy(
      () => import('@/features/interactive-documents/pages/InteractiveDocumentsBusinessPage')
    ),
  },
  {
    path: ROUTE_PATHS.aiFeatures,
    component: lazy(() => import('@/features/ai-features/pages/AiFeaturesBusinessPage')),
  },
  {
    path: ROUTE_PATHS.organisationStructure,
    component: lazy(() => import('@/features/foundations/pages/OrganisationStructureBusinessPage')),
  },
  {
    path: ROUTE_PATHS.rolesPermissions,
    component: lazy(() => import('@/features/foundations/pages/RolesPermissionsBusinessPage')),
  },
  { path: ROUTE_PATHS.users, component: UsersPage },
  { path: ROUTE_PATHS.organizationUsers, component: UsersPage },
  ...PLACEHOLDER_PATHS.map((path) => ({ path, component: ComingSoonPage })),
];
