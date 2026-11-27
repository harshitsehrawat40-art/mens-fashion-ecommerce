import { MaterialIcon } from '../common/MaterialIcon';

const SIZE_CHART_ROWS = [
  { size: 'S', chest: '44"', length: '25.5"', shoulder: '22"' },
  { size: 'M', chest: '46"', length: '26.5"', shoulder: '23"' },
  { size: 'L', chest: '48"', length: '27.5"', shoulder: '24"' },
  { size: 'XL', chest: '50"', length: '28.5"', shoulder: '25"' },
  { size: 'XXL', chest: '52"', length: '29.5"', shoulder: '26"' },
];

export function SizeGuideModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-sm p-margin-mobile"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest w-full max-w-lg p-space-lg flex flex-col gap-space-md shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
            Size Guide (Inches)
          </h3>
          <button
            type="button"
            aria-label="Close Size Guide"
            onClick={onClose}
            className="p-1 text-on-surface hover:text-secondary transition-colors"
          >
            <MaterialIcon name="close" className="text-[24px]" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-space-xs bg-surface-container-low p-space-md font-label-sm text-label-sm uppercase text-on-surface">
          <span>Size</span>
          <span>Chest</span>
          <span>Length</span>
          <span>Shoulder</span>
          {SIZE_CHART_ROWS.map((row) => (
            <div key={row.size} className="contents">
              <span className="text-on-surface-variant">{row.size}</span>
              <span className="text-on-surface-variant">{row.chest}</span>
              <span className="text-on-surface-variant">{row.length}</span>
              <span className="text-on-surface-variant">{row.shoulder}</span>
            </div>
          ))}
        </div>

        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Relaxed boxy fit. Take your normal size for the intended architectural drape.
        </p>
      </div>
    </div>
  );
}
