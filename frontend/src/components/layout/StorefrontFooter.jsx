import { useState } from 'react';
import { Link } from 'react-router-dom';

export function StorefrontFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 2500);
  };

  return (
    <footer className="w-full bg-surface-container-low py-space-xl">
      <div className="w-full px-margin-mobile md:px-margin grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-5 flex flex-col gap-space-md">
          <span className="font-title-lg text-title-lg uppercase text-on-surface">
            AUREUS STUDIOS
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
            Subscribe to receive private access to seasonal lookbooks, limited-edition drops, and archival releases.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-sm bg-surface-container-lowest"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL"
              className="flex-1 px-space-md py-space-sm bg-transparent font-label-sm text-label-sm text-on-surface placeholder-on-surface-variant focus:outline-none"
            />
            <button
              type="submit"
              className="px-space-md py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors"
            >
              {subscribed ? 'Joined' : 'Join'}
            </button>
          </form>
        </div>

        <div className="md:col-span-3 flex flex-col gap-space-sm">
          <span className="font-label-lg text-label-lg uppercase text-on-surface mb-1">
            Customer Care
          </span>
          <Link
            to="/catalog"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Contact Us
          </Link>
          <Link
            to="/checkout"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Shipping &amp; Returns
          </Link>
          <Link
            to="/product"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Size Guide
          </Link>
          <Link
            to="/checkout"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Order Tracking
          </Link>
        </div>

        <div className="md:col-span-2 flex flex-col gap-space-sm">
          <span className="font-label-lg text-label-lg uppercase text-on-surface mb-1">
            Client Services
          </span>
          <Link
            to="/admin"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Admin Portal
          </Link>
          <Link
            to="/login"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            to="/login"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Terms of Service
          </Link>
        </div>

        <div className="md:col-span-2 flex flex-col gap-space-sm">
          <span className="font-label-lg text-label-lg uppercase text-on-surface mb-1">
            Social
          </span>
          <Link
            to="/catalog"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Instagram
          </Link>
          <Link
            to="/#trending-collections"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Editorial Journal
          </Link>
          <Link
            to="/catalog"
            className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            Lookbook Archive
          </Link>
        </div>
      </div>

      <div className="w-full px-margin-mobile md:px-margin mt-space-lg pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm">
        <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
          © 2025 AUREUS STUDIOS. ALL RIGHTS RESERVED.
        </span>
        <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
          PARIS • NEW YORK • TOKYO
        </span>
      </div>
    </footer>
  );
}
