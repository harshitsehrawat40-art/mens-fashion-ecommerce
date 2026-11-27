import { Outlet } from 'react-router-dom';
import { StorefrontHeader } from './StorefrontHeader';
import { StorefrontFooter } from './StorefrontFooter';

export function StorefrontLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface font-body-md text-body-md text-on-surface">
      <StorefrontHeader />
      <main className="w-full pt-16 bg-surface flex-1">
        <Outlet />
      </main>
      <StorefrontFooter />
    </div>
  );
}
