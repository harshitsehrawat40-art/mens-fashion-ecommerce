import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LOGO_URL, STOREFRONT_NAV_LINKS } from '../../data/brand';
import { useStore } from '../../context/StoreContext';
import { MaterialIcon } from '../common/MaterialIcon';

export function StorefrontHeader() {
  const { cartCount, wishlistCount, searchQuery, setSearchQuery } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentParams = new URLSearchParams(location.search);
  const activeCategory = currentParams.get('category') || '';
  const isCatalog = location.pathname === '/catalog';

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== '/catalog') {
      navigate('/catalog');
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 w-full px-margin-mobile md:px-margin flex items-center justify-between gap-gutter">
        <div className="flex items-center gap-space-lg">
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden p-1 text-on-surface hover:text-secondary transition-colors"
          >
            <MaterialIcon name={mobileMenuOpen ? 'close' : 'menu'} className="text-[22px]" />
          </button>

          <Link
            to="/"
            className="flex items-center gap-space-sm shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <img
              alt="AUREUS STUDIOS Logo"
              className="h-8 w-auto object-contain"
              src={LOGO_URL}
            />
            <span className="font-title-lg text-title-lg uppercase tracking-widest text-on-surface">
              AUREUS STUDIOS
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-space-lg">
            {STOREFRONT_NAV_LINKS.map((item) => {
              const isActive =
                isCatalog &&
                ((!activeCategory && item.category === '') ||
                  activeCategory === item.category);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`font-label-lg text-label-lg uppercase transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-on-surface font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-space-md">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center bg-surface-container-low px-space-md py-space-xs w-56"
          >
            <MaterialIcon
              name="search"
              className="text-on-surface-variant text-[18px] mr-2"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH"
              className="bg-transparent w-full font-label-sm text-label-sm uppercase text-on-surface placeholder-on-surface-variant focus:outline-none"
            />
          </form>

          <Link
            to="/login"
            className="hidden sm:inline-flex items-center justify-center px-space-md py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors whitespace-nowrap"
          >
            Login / Sign Up
          </Link>

          <Link
            to="/catalog"
            aria-label="Wishlist"
            className="relative p-1 text-on-surface hover:text-secondary transition-colors"
          >
            <MaterialIcon name="favorite" className="text-[22px]" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center justify-center">
              {wishlistCount}
            </span>
          </Link>

          <Link
            to="/checkout"
            aria-label="Shopping Cart"
            className="relative p-1 text-on-surface hover:text-secondary transition-colors"
          >
            <MaterialIcon name="shopping_bag" className="text-[22px]" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center">
              {cartCount}
            </span>
          </Link>

          <Link
            to="/admin"
            title="Admin Console"
            aria-label="Admin Portal"
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 hover:bg-primary-container transition-colors"
          >
            <MaterialIcon name="person" className="text-on-primary text-[18px]" />
          </Link>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant/40 px-margin-mobile py-space-md flex flex-col gap-space-md shadow-lg">
          <form
            onSubmit={(e) => {
              handleSearchSubmit(e);
              setMobileMenuOpen(false);
            }}
            className="flex md:hidden items-center bg-surface-container-low px-space-md py-space-sm"
          >
            <MaterialIcon
              name="search"
              className="text-on-surface-variant text-[18px] mr-2"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH"
              className="bg-transparent w-full font-label-sm text-label-sm uppercase text-on-surface placeholder-on-surface-variant focus:outline-none"
            />
          </form>

          <nav className="flex flex-col gap-space-sm">
            {STOREFRONT_NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-on-surface py-1 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-space-sm pt-space-xs border-t border-outline-variant/30">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center px-space-md py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase"
            >
              Login / Sign Up
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center px-space-md py-space-sm bg-surface-container-low text-on-surface font-label-lg text-label-lg uppercase"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
