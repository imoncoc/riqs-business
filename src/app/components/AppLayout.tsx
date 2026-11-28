import {
  ArrowUpDownIcon,
  Building03Icon,
  Menu01Icon,
  Moon02Icon,
  Sun03Icon,
} from '@hugeicons/core-free-icons';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import FloatingActions from '@/app/components/FloatingActions';
import LanguageSelect from '@/app/components/LanguageSelect';
import {
  NAVIGATION_FOOTER_ITEMS,
  NAVIGATION_ITEMS,
  NAVIGATION_SECTIONS,
  type NavigationItem,
} from '@/app/config/navigation.config';
import { useApplyPreferences } from '@/app/hooks/useApplyPreferences';
import { ORGANISATION_NAME } from '@/constants/app.constants';
import { Avatar, Button, HugeIcon } from '@/shared/components';
import MainLayout from '@/shared/layouts/MainLayout/MainLayout';
import { useClientStore } from '@/state/store/client/client.store';
import { useConfigStore } from '@/state/store/config/config.store';
import { closeSidebar, toggleSidebar } from '@/store/features/ui/ui.slice';
import { useAppDispatch, useAppSelector } from '@/store/store';

const SIDEBAR_LANGUAGE = 'en';

const AppLayout = () => {
  const { t, i18n } = useTranslation();
  // The sidebar always stays in English, whatever language the rest of the app uses.
  const tSidebar = i18n.getFixedT(SIDEBAR_LANGUAGE);
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  useApplyPreferences();

  const isSidebarOpen = useAppSelector((state) => state.ui.isSidebarOpen);
  const themeMode = useConfigStore((state) => state.themeMode);
  const toggleThemeMode = useConfigStore((state) => state.toggleThemeMode);
  const displayName = useClientStore((state) => state.displayName);

  const toNavItem = (item: NavigationItem) => ({
    path: item.path,
    icon: item.icon,
    label: tSidebar(item.labelKey),
    badge: item.badge,
  });

  const currentItem = NAVIGATION_ITEMS.find((item) => item.path === pathname);

  return (
    <>
      <MainLayout
        brand={
          <button
            type="button"
            className="flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-xxs px-1 py-1 text-left hover:bg-bg-1"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xxs bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-200">
              <HugeIcon icon={Building03Icon} size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{ORGANISATION_NAME}</span>
              <span className="block truncate text-xs text-text-secondary">
                {tSidebar('APP.ORGANIZATION_LEVEL')}
              </span>
            </span>
            <HugeIcon icon={ArrowUpDownIcon} size={16} className="text-text-secondary" />
          </button>
        }
        sections={NAVIGATION_SECTIONS.map((section) => ({
          title: section.titleKey ? tSidebar(section.titleKey) : '',
          items: section.items.map(toNavItem),
        }))}
        footerItems={NAVIGATION_FOOTER_ITEMS.map(toNavItem)}
        headerTitle={
          currentItem ? t(currentItem.titleKey ?? currentItem.labelKey) : t('APP.NOT_FOUND_TITLE')
        }
        headerSubtitle={currentItem?.subtitleKey ? t(currentItem.subtitleKey) : undefined}
        isSidebarOpen={isSidebarOpen}
        onSidebarClose={() => dispatch(closeSidebar())}
        menuButton={
          <Button
            intent="ghost"
            size="small"
            aria-label={t('APP.TOGGLE_MENU')}
            onClick={() => dispatch(toggleSidebar())}
          >
            <HugeIcon icon={Menu01Icon} />
          </Button>
        }
        headerActions={
          <>
            <LanguageSelect />
            <Button
              intent="ghost"
              size="small"
              aria-label={t('APP.TOGGLE_THEME')}
              onClick={toggleThemeMode}
            >
              <HugeIcon icon={themeMode === 'light' ? Moon02Icon : Sun03Icon} />
            </Button>
            <Avatar name={displayName} size="medium" />
            <div className="hidden items-center gap-2 rounded-xxs border border-border bg-bg-2 py-1.5 pr-3 pl-1.5 text-sm font-medium lg:flex">
              <span className="flex size-7 items-center justify-center rounded-xxs bg-success-main text-white">
                <HugeIcon icon={Building03Icon} size={16} />
              </span>
              <span className="whitespace-nowrap">{ORGANISATION_NAME}</span>
            </div>
          </>
        }
      />
      <FloatingActions />
    </>
  );
};

export default AppLayout;
