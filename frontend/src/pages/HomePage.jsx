import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HERO_DATA,
  HOME_REVIEWS,
  NEW_ARRIVALS_PRODUCTS,
  TRENDING_CAPSULES,
} from '../data/products';
import { HomeProductCard } from '../components/products/HomeProductCard';
import { QuickViewModal } from '../components/common/QuickViewModal';
import { MaterialIcon } from '../components/common/MaterialIcon';

export function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [vipEmail, setVipEmail] = useState('');
  const [vipSubscribed, setVipSubscribed] = useState(false);

  const handleVipSubmit = (e) => {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    setVipSubscribed(true);
    setVipEmail('');
    setTimeout(() => setVipSubscribed(false), 2500);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section
        className="relative w-full h-[88vh] min-h-[640px] -mt-16 flex items-end bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('${HERO_DATA.backgroundImage}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/25 to-primary/10" />
        <div className="relative z-10 w-full px-margin-mobile md:px-margin pb-space-xl pt-16 flex flex-col md:flex-row md:items-end justify-between gap-space-lg">
          <div className="flex flex-col gap-space-md max-w-2xl">
            <span className="font-label-lg text-label-lg uppercase text-secondary-fixed tracking-widest">
              {HERO_DATA.eyebrow}
            </span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg uppercase text-on-primary">
              {HERO_DATA.title}
            </h1>
            <p className="font-body-lg text-body-lg text-on-primary/85 max-w-lg">
              {HERO_DATA.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
              <a
                href="#new-arrivals"
                className="inline-flex items-center justify-center px-space-lg py-space-md bg-on-primary text-primary font-label-lg text-label-lg uppercase hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
              >
                Shop Now
              </a>
              <a
                href="#trending-collections"
                className="inline-flex items-center justify-center px-space-lg py-space-md bg-primary/60 backdrop-blur-md text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary transition-colors"
              >
                View Lookbook
              </a>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-end gap-space-xs text-on-primary/80">
            <span className="font-label-sm text-label-sm uppercase">
              {HERO_DATA.slideIndex}
            </span>
            <span className="font-label-sm text-label-sm uppercase [writing-mode:vertical-rl] tracking-widest py-space-sm">
              {HERO_DATA.locations}
            </span>
          </div>
        </div>
      </section>

      {/* 01 — Seasonal Releases / New Arrivals */}
      <section
        id="new-arrivals"
        className="w-full px-margin-mobile md:px-margin py-space-xl flex flex-col gap-space-lg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-lg text-label-lg uppercase text-secondary">
              01 — SEASONAL RELEASES
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">
              NEW ARRIVALS
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-space-xs font-label-lg text-label-lg uppercase text-on-surface hover:text-secondary transition-colors"
          >
            <span>Explore All Pieces</span>
            <MaterialIcon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {NEW_ARRIVALS_PRODUCTS.map((product) => (
            <HomeProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 02 — Curated Capsules / Trending Collections */}
      <section
        id="trending-collections"
        className="w-full px-margin-mobile md:px-margin py-space-lg flex flex-col gap-space-lg"
      >
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-lg text-label-lg uppercase text-secondary">
            02 — CURATED CAPSULES
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">
            TRENDING COLLECTIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {TRENDING_CAPSULES.map((capsule) => (
            <div
              key={capsule.id}
              className={`${capsule.colSpan} relative h-[480px] bg-cover bg-center overflow-hidden group`}
              style={{ backgroundImage: `url('${capsule.image}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              <div className="relative z-10 h-full p-space-lg flex flex-col justify-end gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase text-secondary-fixed">
                  {capsule.badge}
                </span>
                <h3 className="font-headline-md text-headline-md uppercase text-on-primary">
                  {capsule.title}
                </h3>
                <p className="font-body-md text-body-md text-on-primary/80 max-w-md">
                  {capsule.description}
                </p>
                <Link
                  to={`/catalog?category=${encodeURIComponent(capsule.category)}`}
                  className="inline-flex items-center gap-space-xs font-label-lg text-label-lg uppercase text-on-primary pt-space-xs group-hover:text-secondary-fixed transition-colors"
                >
                  <span>{capsule.cta}</span>
                  <MaterialIcon name="arrow_forward" className="text-[18px]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Private Archive Offer */}
      <section className="w-full px-margin-mobile md:px-margin py-space-lg">
        <div className="relative w-full bg-inverse-surface text-inverse-on-surface p-space-lg md:p-space-xl overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
          <svg
            className="absolute right-0 top-0 h-full w-64 text-secondary/15 pointer-events-none"
            fill="none"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect height="160" stroke="currentColor" strokeWidth="1" width="160" x="20" y="20" />
            <line stroke="currentColor" strokeWidth="1" x1="20" x2="180" y1="180" y2="20" />
            <circle cx="100" cy="100" r="48" stroke="currentColor" strokeWidth="1" />
          </svg>
          <div className="relative z-10 flex flex-col gap-space-sm max-w-xl">
            <span className="inline-flex w-fit px-space-sm py-space-xs bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
              PRIVATE ARCHIVE OFFER
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-inverse-on-surface">
              UP TO 30% OFF SELECT PIECES
            </h2>
            <p className="font-body-md text-body-md text-inverse-on-surface/80">
              Limited-time seasonal markdowns on archival outerwear, heavyweight knitwear, and tailored trousers. Complimentary express shipping on orders over $250.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center px-space-lg py-space-md bg-on-primary text-primary font-label-lg text-label-lg uppercase hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
            >
              Shop Special Offers
            </Link>
          </div>
        </div>
      </section>

      {/* 03 — Clientele / Customer Reviews */}
      <section className="w-full px-margin-mobile md:px-margin py-space-xl flex flex-col gap-space-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-lg text-label-lg uppercase text-secondary">
              03 — CLIENTELE
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">
              CUSTOMER REVIEWS
            </h2>
          </div>
          <div className="flex items-center gap-space-sm">
            <div className="flex items-center text-secondary">
              {[...Array(5)].map((_, idx) => (
                <MaterialIcon key={idx} name="star" filled className="text-[18px]" />
              ))}
            </div>
            <span className="font-label-lg text-label-lg uppercase text-on-surface">
              4.9 / 5.0 (420+ VERIFIED)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {HOME_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-surface-container-low p-space-lg flex flex-col justify-between gap-space-md"
            >
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-secondary">
                    {[...Array(5)].map((_, idx) => (
                      <MaterialIcon key={idx} name="star" filled className="text-[16px]" />
                    ))}
                  </div>
                  <span className="font-label-sm text-label-sm uppercase text-secondary">
                    VERIFIED BUYER
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface">
                  {review.quote}
                </p>
              </div>
              <div className="flex items-center justify-between pt-space-sm">
                <span className="font-label-lg text-label-lg uppercase text-on-surface">
                  {review.author}
                </span>
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  {review.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VIP Private Clientele Newsletter */}
      <section className="w-full px-margin-mobile md:px-margin pb-space-xl">
        <div className="bg-surface-container p-space-lg md:p-space-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
          <div className="flex flex-col gap-space-xs max-w-lg">
            <span className="font-label-lg text-label-lg uppercase text-secondary">
              VIP PRIVATE CLIENTELE
            </span>
            <h2 className="font-headline-md text-headline-md uppercase text-on-surface">
              JOIN THE AUREUS ARCHIVE
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Receive early access to numbered drops, private lookbook previews, and invitations to flagship showroom events.
            </p>
          </div>
          <form
            onSubmit={handleVipSubmit}
            className="w-full lg:w-auto flex flex-col sm:flex-row gap-space-sm min-w-0 lg:min-w-[440px]"
          >
            <input
              type="email"
              required
              value={vipEmail}
              onChange={(e) => setVipEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL ADDRESS"
              className="flex-1 px-space-md py-space-md bg-surface-container-lowest font-label-sm text-label-sm text-on-surface placeholder-on-surface-variant focus:outline-none"
            />
            <button
              type="submit"
              className="px-space-lg py-space-md bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              {vipSubscribed ? 'SUBSCRIBED' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        showImage={false}
      />
    </div>
  );
}
