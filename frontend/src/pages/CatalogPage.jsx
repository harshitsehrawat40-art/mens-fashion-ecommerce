import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CATALOG_BRANDS,
  CATALOG_CATEGORIES,
  CATALOG_COLOR_FILTERS,
  CATALOG_PRODUCTS,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { CatalogProductCard } from '../components/products/CatalogProductCard';
import { QuickViewModal } from '../components/common/QuickViewModal';
import { MaterialIcon } from '../components/common/MaterialIcon';

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchQuery, setSearchQuery } = useStore();

  const initialCategory = searchParams.get('category');

  const [selectedCategories, setSelectedCategories] = useState(() =>
    initialCategory ? [initialCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(1200);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) {
      setSelectedCategories([paramCat]);
    } else {
      setSelectedCategories([]);
    }
  }, [searchParams]);

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(1200);
    setSelectedSize(null);
    setSelectedColor(null);
    setMinRating(0);
    setSearchQuery('');
    if (searchParams.has('category')) {
      setSearchParams({});
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = CATALOG_PRODUCTS.filter((product) => {
      const matchCat =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);
      const matchBrand =
        selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchPrice = product.price <= maxPrice;
      const matchSize = !selectedSize || product.sizes.includes(selectedSize);
      const matchColor =
        !selectedColor || product.colors.includes(selectedColor);
      const matchRating = product.rating >= minRating;
      const matchQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return (
        matchCat &&
        matchBrand &&
        matchPrice &&
        matchSize &&
        matchColor &&
        matchRating &&
        matchQuery
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'popular') return b.popularity - a.popularity;
      if (sortBy === 'bestselling') return b.bestseller - a.bestseller;
      return b.newest - a.newest;
    });
  }, [
    selectedCategories,
    selectedBrands,
    maxPrice,
    selectedSize,
    selectedColor,
    minRating,
    sortBy,
    searchQuery,
  ]);

  return (
    <div className="flex flex-col w-full">
      {/* Editorial Collection Header */}
      <section className="w-full px-margin-mobile md:px-margin pt-space-lg pb-space-md flex flex-col md:flex-row md:items-end justify-between gap-gutter">
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-sm text-label-sm uppercase text-secondary tracking-widest">
            01 / ARCHIVE &amp; SEASONAL
          </span>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">
            COLLECTION CATALOG
          </h1>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          Architectural silhouettes, heavyweight Japanese cottons, and technical outerwear engineered for quiet confidence.
        </p>
      </section>

      {/* Main Catalog Layout: Left Faceted Sidebar + Right Product Grid */}
      <section className="w-full px-margin-mobile md:px-margin pb-space-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Sidebar: Faceted Filters */}
        <aside className="lg:col-span-3 bg-surface-container-low p-space-lg flex flex-col gap-space-lg">
          <div className="flex items-center justify-between">
            <span className="font-title-lg text-title-lg uppercase text-on-surface">
              Filters
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors underline underline-offset-4"
            >
              Reset All
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase text-on-surface">
              Category
            </span>
            <div className="flex flex-col gap-space-xs">
              {CATALOG_CATEGORIES.map((cat) => (
                <label
                  key={cat.name}
                  className="flex items-center justify-between py-1 cursor-pointer group"
                >
                  <span className="flex items-center gap-space-sm">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.name)}
                      onChange={() => toggleCategory(cat.name)}
                      className="accent-primary w-3.5 h-3.5 cursor-pointer"
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">
                      {cat.name}
                    </span>
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {cat.count}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg uppercase text-on-surface">
                Price Range
              </span>
              <span className="font-label-sm text-label-sm text-secondary">
                $50 – ${maxPrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="1200"
              step="25"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer h-1 bg-surface-container-highest"
            />
            <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
              <span>$50</span>
              <span>$600</span>
              <span>$1,200</span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase text-on-surface">
              Size
            </span>
            <div className="grid grid-cols-5 gap-space-xs">
              {SIZES.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      setSelectedSize((prev) => (prev === size ? null : size))
                    }
                    className={`py-space-sm font-label-sm text-label-sm uppercase transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Swatches */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase text-on-surface">
              Color
            </span>
            <div className="flex flex-wrap gap-space-sm">
              {CATALOG_COLOR_FILTERS.map((swatch) => {
                const active = selectedColor === swatch.name;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    aria-label={swatch.name}
                    title={swatch.name}
                    onClick={() =>
                      setSelectedColor((prev) =>
                        prev === swatch.name ? null : swatch.name
                      )
                    }
                    className={`w-7 h-7 ${swatch.className} flex items-center justify-center transition-transform hover:scale-110 ${
                      active ? 'scale-110 ring-2 ring-primary ring-offset-2' : ''
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Brand Filter */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase text-on-surface">
              Brand / Line
            </span>
            <div className="flex flex-col gap-space-xs">
              {CATALOG_BRANDS.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-space-sm py-1 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="accent-primary w-3.5 h-3.5 cursor-pointer"
                  />
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    {brand}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Customer Ratings */}
          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase text-on-surface">
              Customer Ratings
            </span>
            <div className="flex flex-col gap-space-xs">
              <label className="flex items-center gap-space-sm py-1 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === 4.5}
                  onChange={() => setMinRating(4.5)}
                  className="accent-primary w-3.5 h-3.5 cursor-pointer"
                />
                <span className="flex items-center gap-1 font-body-sm text-body-sm text-on-surface">
                  <MaterialIcon
                    name="star"
                    filled
                    className="text-[15px] text-secondary"
                  />
                  4.5 &amp; UP
                </span>
              </label>

              <label className="flex items-center gap-space-sm py-1 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === 4.0}
                  onChange={() => setMinRating(4.0)}
                  className="accent-primary w-3.5 h-3.5 cursor-pointer"
                />
                <span className="flex items-center gap-1 font-body-sm text-body-sm text-on-surface">
                  <MaterialIcon
                    name="star"
                    filled
                    className="text-[15px] text-secondary"
                  />
                  4.0 &amp; UP
                </span>
              </label>

              <label className="flex items-center gap-space-sm py-1 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === 0}
                  onChange={() => setMinRating(0)}
                  className="accent-primary w-3.5 h-3.5 cursor-pointer"
                />
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  ALL RATINGS
                </span>
              </label>
            </div>
          </div>
        </aside>

        {/* Right Column: Top Sort Bar + 3-Column Product Grid */}
        <div className="lg:col-span-9 flex flex-col gap-space-lg">
          {/* Top Bar */}
          <div className="w-full bg-surface-container-low px-space-lg py-space-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-sm">
              <span className="font-label-lg text-label-lg uppercase text-on-surface">
                SHOWING {filteredAndSortedProducts.length} OF{' '}
                {CATALOG_PRODUCTS.length} PIECES
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant hidden md:inline">
                • FW25 / ARCHIVE
              </span>
            </div>

            <div className="flex items-center gap-space-sm">
              <label
                htmlFor="sortSelect"
                className="font-label-sm text-label-sm uppercase text-on-surface-variant"
              >
                Sort By:
              </label>
              <select
                id="sortSelect"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-surface-container-lowest px-space-md py-space-xs font-label-sm text-label-sm uppercase text-on-surface focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="popular">Most Popular</option>
                <option value="bestselling">Best Selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
              {filteredAndSortedProducts.map((product) => (
                <CatalogProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low p-space-xl flex flex-col items-center justify-center text-center gap-space-md">
              <p className="font-headline-sm text-headline-sm uppercase text-on-surface">
                No pieces match your current filters
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Adjust your category, size, or price selections to explore the full Autumn / Winter archive.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-space-lg py-space-sm bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-container transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        showImage
      />
    </div>
  );
}
