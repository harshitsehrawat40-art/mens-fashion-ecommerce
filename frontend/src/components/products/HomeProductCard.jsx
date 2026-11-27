import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { MaterialIcon } from '../common/MaterialIcon';

export function HomeProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.defaultSize || 'M');
  const [added, setAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    const colorName = product.swatches[selectedSwatch]?.label || 'Obsidian';
    addToCart({
      id: product.id,
      name: product.name,
      meta: `Size: ${selectedSize} • ${colorName}`,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="product-card flex flex-col bg-surface-container-lowest shadow-sm group">
      <div className="relative w-full aspect-[3/4] bg-surface-container-low overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <span className="absolute top-3 left-3 px-space-sm py-space-xs bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
          {product.discount}
        </span>
        <button
          type="button"
          aria-label="Add to Wishlist"
          onClick={() => toggleWishlist(product.id)}
          className={`wishlist-btn absolute top-3 right-3 w-9 h-9 bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center transition-colors ${
            wishlisted
              ? 'text-secondary'
              : 'text-on-surface hover:text-secondary'
          }`}
        >
          <MaterialIcon
            name="favorite"
            filled={wishlisted}
            className="text-[20px]"
          />
        </button>
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="quick-view-btn absolute bottom-3 left-3 right-3 py-space-sm bg-surface-container-lowest/95 backdrop-blur-sm text-on-surface font-label-sm text-label-sm uppercase opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:text-on-primary"
        >
          Quick View
        </button>
      </div>

      <div className="p-space-md flex flex-col gap-space-sm flex-1 justify-between">
        <div className="flex flex-col gap-space-xs">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-title-lg text-title-lg uppercase text-on-surface truncate hover:text-secondary transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-space-sm">
            <span className="font-body-md text-body-md font-semibold text-on-surface">
              ${product.price}
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant line-through">
              ${product.originalPrice}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-space-sm pt-space-xs">
          <div className="flex items-center justify-between gap-space-sm">
            <div className="flex items-center gap-1.5 swatch-group">
              {product.swatches.map((swatch, idx) => (
                <button
                  key={swatch.label}
                  type="button"
                  aria-label={swatch.label}
                  onClick={() => setSelectedSwatch(idx)}
                  className={`swatch-btn w-4 h-4 ${swatch.colorClass} ${
                    selectedSwatch === idx
                      ? 'ring-offset-2 ring-1 ring-primary'
                      : ''
                  }`}
                />
              ))}
            </div>
            <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
              {product.fabricTag}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1 size-group">
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`size-btn py-1 font-label-sm text-label-sm uppercase transition-colors ${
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

          <button
            type="button"
            onClick={handleAddToCart}
            className={`add-to-cart-btn w-full py-space-sm font-label-lg text-label-lg uppercase transition-colors ${
              added
                ? 'bg-secondary text-on-secondary'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            {added ? 'ADDED TO BAG' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
