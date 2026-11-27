import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { MaterialIcon } from '../common/MaterialIcon';

export function CatalogProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [added, setAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      meta: `Size: ${product.sizes?.[0] || 'L'} • ${product.colors?.[0] || 'Obsidian'}`,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product-card group flex flex-col bg-surface-container-lowest transition-transform duration-300">
      <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <span className="absolute top-3 left-3 px-space-sm py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
          {product.discount}
        </span>
        <button
          type="button"
          aria-label="Add to Wishlist"
          onClick={() => toggleWishlist(product.id)}
          className={`wishlist-btn absolute top-3 right-3 w-9 h-9 bg-surface/90 backdrop-blur-sm flex items-center justify-center transition-colors ${
            wishlisted
              ? 'text-secondary'
              : 'text-on-surface hover:text-secondary'
          }`}
        >
          <MaterialIcon
            name="favorite"
            filled={wishlisted}
            className="text-[18px]"
          />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex gap-space-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="quick-view-btn flex-1 py-space-sm bg-surface/95 text-on-surface font-label-sm text-label-sm uppercase hover:bg-primary hover:text-on-primary transition-colors"
          >
            Quick View
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            className={`add-cart-btn flex-1 py-space-sm font-label-sm text-label-sm uppercase transition-colors ${
              added
                ? 'bg-secondary text-on-secondary'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            {added ? 'ADDED TO BAG' : 'Add to Cart'}
          </button>
        </div>
      </div>

      <div className="p-space-md flex flex-col gap-space-xs">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
            {product.brand}
          </span>
          <span className="font-label-sm text-label-sm text-secondary flex items-center gap-0.5">
            <MaterialIcon name="star" filled className="text-[13px]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h2 className="font-title-lg text-title-lg uppercase text-on-surface truncate hover:text-secondary transition-colors">
            {product.name}
          </h2>
        </Link>

        <div className="flex items-center gap-space-sm">
          <span className="font-body-md text-body-md text-on-surface font-semibold">
            ${product.price.toLocaleString()}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant line-through">
            ${product.originalPrice.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between pt-space-xs">
          <div className="flex items-center gap-1">
            {product.colorClasses.map((cls, index) => (
              <span key={index} className={`w-3.5 h-3.5 ${cls}`} />
            ))}
          </div>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {product.sizeLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
