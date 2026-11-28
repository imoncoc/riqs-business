import type { ReactNode } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import type { IconSvgElement } from '@hugeicons/react';
import HugeIcon from '@/shared/components/HugeIcon/HugeIcon';
import { cn } from '@/shared/utils/cn.utils';

export type MainLayoutNavItem = {
  path: string;
  label: string;
  icon: IconSvgElement;
  badge?: number;
};

export type MainLayoutNavSection = {
  title: string;
  items: MainLayoutNavItem[];
};

type MainLayoutProps = {
  /** Top of the sidebar (unit name / logo). */
  brand: ReactNode;
  sections: MainLayoutNavSection[];
  /** Pinned to the bottom of the sidebar. */
  footerItems?: MainLayoutNavItem[];
  headerTitle: string;
  headerSubtitle?: string;
  isSidebarOpen: boolean;
  headerActions?: ReactNode;
  onSidebarClose: () => void;
  menuButton: ReactNode;
};

type SidebarLinkProps = {
  item: MainLayoutNavItem;
  onClick: () => void;
};

const SidebarLink = ({ item, onClick }: SidebarLinkProps) => (
  <NavLink
    to={item.path}
    end
    onClick={onClick}
    className={({ isActive }) =>
      cn(
        'flex items-center gap-3 rounded-xxs border px-3 py-2 text-sm font-medium transition-colors',
        isActive
          ? 'border-border bg-bg-1 text-text-primary shadow-card'
          : 'border-transparent text-text-secondary hover:bg-bg-1 hover:text-text-primary'
      )
    }
  >
    <HugeIcon icon={item.icon} />
    <span className="flex-1 truncate">{item.label}</span>
    {item.badge !== undefined && (
      <span className="flex min-w-5 items-center justify-center rounded-round bg-success-main px-1.5 text-xs font-semibold text-white">
        {item.badge}
      </span>
    )}
  </NavLink>
);

/** Domain-agnostic shell: sidebar + header + routed content. All data comes in through props. */
const MainLayout = ({
  brand,
  sections,
  footerItems = [],
  headerTitle,
  headerSubtitle,
  isSidebarOpen,
  headerActions,
  onSidebarClose,
  menuButton,
}: MainLayoutProps) => (
  <div className="flex min-h-screen">
    {isSidebarOpen && (
      <button
        type="button"
        aria-label="Close menu"
        className="fixed inset-0 z-20 bg-black/30 md:hidden"
        onClick={onSidebarClose}
      />
    )}

    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-30 flex w-60 flex-col border-r border-border bg-bg-2 transition-transform',
        'md:sticky md:top-0 md:h-screen md:translate-x-0',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}
    >
      <div className="flex h-16 shrink-0 items-center gap-3 px-4">{brand}</div>

      <nav className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 pb-4">
        {sections.map((section) => (
          <div key={section.title || section.items[0]?.path} className="flex flex-col gap-1">
            {section.title && (
              <p className="px-3 py-1 text-xs font-semibold text-text-disabled">{section.title}</p>
            )}
            {section.items.map((item) => (
              <SidebarLink key={item.path} item={item} onClick={onSidebarClose} />
            ))}
          </div>
        ))}
      </nav>

      {footerItems.length > 0 && (
        <div className="flex shrink-0 flex-col gap-1 border-t border-border p-3">
          {footerItems.map((item) => (
            <SidebarLink key={item.path} item={item} onClick={onSidebarClose} />
          ))}
        </div>
      )}
    </aside>

    <div className="flex min-w-0 flex-1 flex-col">
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-bg-2 px-4 md:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <div className="md:hidden">{menuButton}</div>
          <div className="min-w-0">
            <h1 className="truncate text-xl leading-tight font-bold">{headerTitle}</h1>
            {headerSubtitle && (
              <p className="truncate text-xs text-text-secondary">{headerSubtitle}</p>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">{headerActions}</div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  </div>
);

export default MainLayout;
