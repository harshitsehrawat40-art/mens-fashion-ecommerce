import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ADMIN_NAV_LINKS, LOGO_URL } from '../../data/brand';
import { MaterialIcon } from '../common/MaterialIcon';

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-surface font-body-md text-body-md text-on-surface">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-primary/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex flex-col pt-6 pb-8 transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-6 mb-10 flex items-center justify-between gap-space-sm">
          <Link to="/" className="flex items-center gap-space-sm">
            <img
              alt="AUREUS STUDIOS Logo"
              className="h-7 w-auto object-contain"
              src={LOGO_URL}
            />
            <span className="font-title-lg text-title-lg uppercase text-on-surface">
              AUREUS
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-on-surface-variant hover:text-on-surface"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>

        <nav className="flex-1 px-4 flex flex-col gap-space-xs">
          {ADMIN_NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center px-4 py-3 font-label-lg text-label-lg uppercase transition-colors ${
                  isActive
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <MaterialIcon name={item.icon} className="mr-3 text-[20px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 px-margin-mobile md:px-margin flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <button
              type="button"
              aria-label="Open sidebar"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1 text-on-surface hover:text-secondary transition-colors mr-1"
            >
              <MaterialIcon name="menu" className="text-[22px]" />
            </button>
            <img
              alt="AUREUS STUDIOS Logo"
              className="h-6 w-auto object-contain"
              src={LOGO_URL}
            />
            <span className="font-label-lg text-label-lg uppercase text-on-surface-variant">
              Admin Console
            </span>
          </div>

          <div className="flex items-center gap-space-md">
            <button
              type="button"
              aria-label="Notifications"
              className="text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <MaterialIcon name="notifications" className="text-[20px]" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <MaterialIcon name="person" className="text-on-primary text-[18px]" />
            </div>
          </div>
        </header>

        <main className="relative pt-16 bg-surface">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
