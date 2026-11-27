export function MaterialIcon({ name, className = '', filled = false }) {
  return (
    <span
      className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
