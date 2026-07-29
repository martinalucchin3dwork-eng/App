export function Badge({ color, className = '', children }) {
  const style = color
    ? { backgroundColor: `${color}1a`, color, borderColor: `${color}40` }
    : undefined;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${
        !color ? 'border-neutral-200 bg-neutral-100 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300' : ''
      } ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}
