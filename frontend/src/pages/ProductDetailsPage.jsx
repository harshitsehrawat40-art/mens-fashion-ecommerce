import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CATALOG_PRODUCTS,
  NEW_ARRIVALS_PRODUCTS,
  PRODUCT_DETAIL_DEFAULT,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { SizeGuideModal } from '../components/product-details/SizeGuideModal';

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const product = useMemo(() => {
    if (!id) return PRODUCT_DETAIL_DEFAULT;

    const fromCatalog = CATALOG_PRODUCTS.find((item) => item.id === id);
    const fromHome = NEW_ARRIVALS_PRODUCTS.find((item) => item.id === id);
    const match = fromCatalog || fromHome;

    if (!match || id === PRODUCT_DETAIL_DEFAULT.id) {
      return PRODUCT_DETAIL_DEFAULT;
    }

    return {
      ...PRODUCT_DETAIL_DEFAULT,
      id: match.id,
      name: match.name,
      category: match.category || PRODUCT_DETAIL_DEFAULT.category,
      collection: match.brand || PRODUCT_DETAIL_DEFAULT.collection,
      price: match.price,
      originalPrice: match.originalPrice,
      discountBadge: match.discount ? `${match.discount.replace('-', '')} OFF` : 'ARCHIVE',
      rating: match.rating || PRODUCT_DETAIL_DEFAULT.rating,
      mainImage: match.image,
      thumbnails: [
        { src: match.image, alt: match.name },
        ...PRODUCT_DETAIL_DEFAULT.thumbnails.slice(1),
      ],
    };
  }, [id]);

  const [activeThumb, setActiveThumb] = useState(0);
  const [activeImageSrc, setActiveImageSrc] = useState(product.mainImage);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState('L');
  const [qty, setQty] = useState(1);
  const [cartFeedbackVisible, setCartFeedbackVisible] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [pinMessage, setPinMessage] = useState('');
  const [infoOpen, setInfoOpen] = useState(true);
  const [returnOpen, setReturnOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setActiveThumb(0);
    setActiveImageSrc(product.mainImage);
    setIsZoomed(false);
    setQty(1);
  }, [product]);

  const handleThumbSelect = (idx) => {
    setActiveThumb(idx);
    setActiveImageSrc(product.thumbnails[idx].src);
    setIsZoomed(false);
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      meta: `Size: ${selectedSize} • ${selectedColor}`,
      price: product.price,
      quantity: qty,
      image: activeImageSrc,
    });
    setCartFeedbackVisible(true);
    setTimeout(() => setCartFeedbackVisible(false), 3500);
  };

  const handleBuyNow = () => {
    addToCart({
      id: product.id,
      name: product.name,
      meta: `Size: ${selectedSize} • ${selectedColor}`,
      price: product.price,
      quantity: qty,
      image: activeImageSrc,
    });
    navigate('/checkout');
  };

  const handlePinCheck = (e) => {
    e.preventDefault();
    const val = pinCode.trim();
    if (val.length >= 4) {
      setPinMessage(
        `Complimentary express delivery available to ${val.toUpperCase()} — Est. 2-3 business days.`
      );
    } else {
      setPinMessage('Please enter a valid 4 to 6 digit postal/PIN code.');
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb & Editorial Marker */}
      <div className="w-full px-margin-mobile md:px-margin py-space-md flex items-center justify-between bg-surface">
        <div className="flex items-center gap-space-sm font-label-sm text-label-sm uppercase text-on-surface-variant">
          <Link to="/" className="hover:text-on-surface transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/catalog?category=${encodeURIComponent(product.category)}`}
            className="hover:text-on-surface transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-on-surface">{product.name}</span>
        </div>
        <span className="hidden sm:inline-block font-label-sm text-label-sm uppercase text-on-surface-variant">
          {product.refCode}
        </span>
      </div>

      {/* Main Product Showcase Split */}
      <section className="w-full px-margin-mobile md:px-margin pb-space-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Column: Multi-Angle Product Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-gutter">
          {/* 4 Thumbnail Angles */}
          <div className="flex md:flex-col gap-space-sm md:w-24 shrink-0 overflow-x-auto">
            {product.thumbnails.map((thumb, idx) => {
              const active = activeThumb === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleThumbSelect(idx)}
                  className={`relative aspect-[3/4] w-20 md:w-full bg-surface-container-low overflow-hidden shrink-0 transition-opacity ${
                    active ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-full object-cover"
                  />
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Product Image with Interactive Zoom */}
          <div
            onClick={() => setIsZoomed((prev) => !prev)}
            className={`relative flex-1 aspect-[3/4] bg-surface-container-low overflow-hidden group ${
              isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          >
            <img
              src={activeImageSrc}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                isZoomed ? 'scale-150' : ''
              }`}
            />
            <div className="absolute top-space-md left-space-md bg-surface-container-lowest/90 backdrop-blur-md px-space-sm py-space-xs">
              <span className="font-label-sm text-label-sm uppercase text-on-surface">
                {product.fabricBadge}
              </span>
            </div>
            <button
              type="button"
              aria-label="Toggle Zoom"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed((prev) => !prev);
              }}
              className="absolute bottom-space-md right-space-md flex items-center gap-space-xs bg-surface-container-lowest/90 backdrop-blur-md px-space-sm py-space-xs text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
            >
              <MaterialIcon
                name={isZoomed ? 'zoom_out' : 'zoom_in'}
                className="text-[16px]"
              />
              <span className="font-label-sm text-label-sm uppercase">
                {isZoomed ? 'Reset' : 'Zoom'}
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Product Details & Actions */}
        <div className="lg:col-span-5 flex flex-col gap-space-md lg:pl-space-md">
          {/* Title & Rating */}
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase text-secondary">
                {product.collection}
              </span>
              <a
                href="#reviews-section"
                className="flex items-center gap-1 text-on-surface hover:text-secondary transition-colors"
              >
                <div className="flex items-center text-secondary">
                  <MaterialIcon name="star" filled className="text-[16px]" />
                  <MaterialIcon name="star" filled className="text-[16px]" />
                  <MaterialIcon name="star" filled className="text-[16px]" />
                  <MaterialIcon name="star" filled className="text-[16px]" />
                  <MaterialIcon name="star_half" filled className="text-[16px]" />
                </div>
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant ml-1">
                  {product.rating} ({product.reviewCount})
                </span>
              </a>
            </div>
            <h1 className="font-headline-md text-headline-md uppercase text-on-surface">
              {product.name}
            </h1>
          </div>

          {/* Price with Strikethrough & Discount Badge */}
          <div className="flex items-center gap-space-md py-space-xs">
            <span className="font-headline-sm text-headline-sm text-on-surface">
              ${product.price}
            </span>
            <span className="font-body-lg text-body-lg text-on-surface-variant line-through">
              ${product.originalPrice}
            </span>
            <span className="px-space-sm py-space-xs bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
              {product.discountBadge}
            </span>
          </div>

          <p className="font-body-md text-body-md text-on-surface-variant">
            {product.description}
          </p>

          {/* Color Selector Swatches */}
          <div className="flex flex-col gap-space-sm pt-space-xs">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg uppercase text-on-surface">
                Color:{' '}
                <span className="text-on-surface-variant">{selectedColor}</span>
              </span>
            </div>
            <div className="flex items-center gap-space-sm">
              {product.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    aria-label={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-9 h-9 ${color.bgClass} flex items-center justify-center transition-transform ${
                      active ? 'scale-105 shadow-sm' : 'hover:scale-105'
                    }`}
                  >
                    {active && (
                      <MaterialIcon
                        name="check"
                        className={`${color.checkClass} text-[16px]`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector & Size Guide Modal Link */}
          <div className="flex flex-col gap-space-sm pt-space-xs">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg uppercase text-on-surface">
                Select Size:{' '}
                <span className="text-on-surface-variant">{selectedSize}</span>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="flex items-center gap-1 font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-on-surface underline underline-offset-4 transition-colors"
              >
                <MaterialIcon name="straighten" className="text-[16px]" />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="grid grid-cols-5 gap-space-sm">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-space-sm font-label-lg text-label-lg uppercase transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector & Action Buttons */}
          <div className="flex flex-col gap-space-sm pt-space-sm">
            <div className="flex items-stretch gap-space-sm">
              <div className="flex items-center bg-surface-container-low px-space-sm">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  className="p-space-sm text-on-surface hover:text-secondary transition-colors"
                >
                  <MaterialIcon name="remove" className="text-[18px]" />
                </button>
                <span className="w-8 text-center font-label-lg text-label-lg text-on-surface">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((prev) => prev + 1)}
                  className="p-space-sm text-on-surface hover:text-secondary transition-colors"
                >
                  <MaterialIcon name="add" className="text-[18px]" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-space-md bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors flex items-center justify-center gap-space-sm"
              >
                <MaterialIcon name="shopping_bag" className="text-[18px]" />
                <span>Add to Cart</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full py-space-md bg-surface-container-high text-on-surface font-label-lg text-label-lg uppercase hover:bg-surface-container-highest transition-colors"
            >
              Buy Now
            </button>

            {cartFeedbackVisible && (
              <div className="bg-secondary-container text-on-secondary-container px-space-md py-space-sm font-label-sm text-label-sm uppercase flex items-center justify-between">
                <span>Added to your bag</span>
                <Link to="/checkout" className="underline underline-offset-4">
                  View Bag
                </Link>
              </div>
            )}
          </div>

          {/* PIN Code Delivery Availability Checker */}
          <div className="bg-surface-container-low p-space-md flex flex-col gap-space-sm mt-space-xs">
            <div className="flex items-center gap-space-xs">
              <MaterialIcon
                name="local_shipping"
                className="text-[18px] text-on-surface"
              />
              <span className="font-label-lg text-label-lg uppercase text-on-surface">
                Delivery Availability
              </span>
            </div>
            <form onSubmit={handlePinCheck} className="flex gap-space-sm">
              <input
                type="text"
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value)}
                placeholder="ENTER PIN / ZIP CODE"
                className="flex-1 bg-surface-container-lowest px-space-md py-space-sm font-label-sm text-label-sm uppercase text-on-surface placeholder-on-surface-variant focus:outline-none"
              />
              <button
                type="submit"
                className="px-space-md py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors"
              >
                Check
              </button>
            </form>
            {pinMessage && (
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {pinMessage}
              </p>
            )}
          </div>

          {/* Collapsible Accordion Tabs */}
          <div className="flex flex-col gap-space-xs pt-space-xs">
            <div className="bg-surface-container-low">
              <button
                type="button"
                aria-expanded={infoOpen}
                onClick={() => setInfoOpen((prev) => !prev)}
                className="w-full px-space-md py-space-md flex items-center justify-between text-left"
              >
                <span className="font-label-lg text-label-lg uppercase text-on-surface">
                  Product Information
                </span>
                <MaterialIcon
                  name="expand_more"
                  className={`text-[20px] text-on-surface transition-transform ${
                    infoOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {infoOpen && (
                <div className="px-space-md pb-space-md font-body-sm text-body-sm text-on-surface-variant flex flex-col gap-space-xs">
                  {product.productInfoBullets.map((bullet, idx) => (
                    <p key={idx}>{bullet}</p>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-surface-container-low">
              <button
                type="button"
                aria-expanded={returnOpen}
                onClick={() => setReturnOpen((prev) => !prev)}
                className="w-full px-space-md py-space-md flex items-center justify-between text-left"
              >
                <span className="font-label-lg text-label-lg uppercase text-on-surface">
                  Return &amp; Exchange Policy
                </span>
                <MaterialIcon
                  name="expand_more"
                  className={`text-[20px] text-on-surface transition-transform ${
                    returnOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {returnOpen && (
                <div className="px-space-md pb-space-md font-body-sm text-body-sm text-on-surface-variant flex flex-col gap-space-xs">
                  <p>{product.returnPolicy}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section
        id="reviews-section"
        className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-low"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Rating Summary */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm uppercase text-secondary">
              VERIFIED CLIENTELE
            </span>
            <h2 className="font-headline-md text-headline-md uppercase text-on-surface">
              Customer Reviews
            </h2>
            <div className="flex items-baseline gap-space-sm">
              <span className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
                {product.rating}
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                out of 5.0 ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Rating Breakdown Bars */}
            <div className="flex flex-col gap-space-xs pt-space-xs">
              {product.ratingBreakdown.map((row) => (
                <div key={row.label} className="flex items-center gap-space-sm">
                  <span className="font-label-sm text-label-sm text-on-surface w-8">
                    {row.label}
                  </span>
                  <div className="flex-1 h-1.5 bg-surface-container-highest overflow-hidden">
                    <div className={`h-full bg-primary ${row.widthClass}`} />
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant w-8 text-right">
                    {row.percent}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="mt-space-sm self-start px-space-lg py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors"
            >
              Write a Review
            </button>
          </div>

          {/* Review Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {product.reviews.map((review) => (
              <div
                key={review.id}
                className="bg-surface-container-lowest p-space-lg flex flex-col justify-between gap-space-md"
              >
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-secondary">
                      {[...Array(5)].map((_, idx) => (
                        <MaterialIcon
                          key={idx}
                          name="star"
                          filled
                          className="text-[16px]"
                        />
                      ))}
                    </div>
                    <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                      {review.date}
                    </span>
                  </div>
                  <h3 className="font-title-lg text-title-lg uppercase text-on-surface">
                    {review.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {review.body}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-space-sm">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface">
                    {review.author}
                  </span>
                  <span className="font-label-sm text-label-sm uppercase text-secondary">
                    VERIFIED BUYER
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Related Products Grid */}
      <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface">
        <div className="flex items-end justify-between mb-space-lg">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase text-secondary">
              COMPLETE THE SILHOUETTE
            </span>
            <h2 className="font-headline-md text-headline-md uppercase text-on-surface">
              Related Products
            </h2>
          </div>
          <Link
            to="/catalog"
            className="font-label-lg text-label-lg uppercase text-on-surface hover:text-secondary underline underline-offset-4 transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
          {product.relatedProducts.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="group flex flex-col gap-space-sm"
            >
              <div className="aspect-[3/4] w-full bg-surface-container-low overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col gap-space-xs">
                <h3 className="font-title-lg text-title-lg uppercase text-on-surface truncate">
                  {item.name}
                </h3>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  ${item.price.toLocaleString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
