import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MaterialIcon } from './MaterialIcon';
import { useStore } from '../../context/StoreContext';

export function QuickViewModal({ product, onClose, showImage = false }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setAdded(false);
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      meta: `Size: ${product.defaultSize || 'L'} • Obsidian`,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 850);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-space-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`bg-surface-container-lowest w-full ${
          showImage ? 'max-w-2xl' : 'max-w-lg'
        } p-space-lg flex flex-col gap-space-md shadow-xl`}
      >
        <div className="flex items-center justify-between">
          <span className="font-label-lg text-label-lg uppercase text-secondary">
            QUICK VIEW
          </span>
          <button
            type="button"
            aria-label="Close Quick View"
            onClick={onClose}
            className="p-1 text-on-surface hover:text-secondary transition-colors"
          >
            <MaterialIcon name="close" className="text-[22px]" />
          </button>
        </div>

        {showImage ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="aspect-[3/4] bg-surface-container overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  {product.brand || 'AUREUS ATELIER'}
                </span>
                <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                  {product.name}
                </h3>
                <div className="flex items-center gap-space-sm">
                  <span className="font-title-lg text-title-lg text-on-surface">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="font-body-sm text-body-sm text-on-surface-variant line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Crafted from heavyweight archival textiles with precision-engineered seams and relaxed architectural drape.
                </p>
                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="font-label-sm text-label-sm uppercase text-on-surface underline underline-offset-4 hover:text-secondary transition-colors pt-1"
                >
                  View Full Details
                </Link>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className={`w-full py-space-sm font-label-lg text-label-lg uppercase transition-colors ${
                  added
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-primary text-on-primary hover:bg-primary-container'
                }`}
              >
                {added ? 'Added to Bag' : 'Add to Bag'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-space-xs">
              <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                {product.name}
              </h3>
              <div className="flex items-center gap-space-sm">
                <span className="font-body-lg text-body-lg font-semibold text-on-surface">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="font-body-md text-body-md text-on-surface-variant line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Crafted in limited quantities with architectural proportions and premium European &amp; Japanese textiles. Ships within 24 hours from our Paris &amp; New York ateliers.
            </p>
            <div className="flex flex-col sm:flex-row gap-space-sm">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-space-md font-label-lg text-label-lg uppercase transition-colors ${
                  added
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-primary text-on-primary hover:bg-primary-container'
                }`}
              >
                {added ? 'ADDED TO BAG' : 'Add to Bag'}
              </button>
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="px-space-lg py-space-md bg-surface-container-low text-on-surface font-label-lg text-label-lg uppercase hover:bg-surface-container-high transition-colors text-center"
              >
                Details
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
