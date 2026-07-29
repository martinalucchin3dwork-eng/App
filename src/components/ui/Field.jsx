const baseInput =
  'w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-accent dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100';

export function Field({ label, children }) {
  return (
    <label className="mb-3 block text-left">
      {label && <span className="mb-1 block text-xs font-medium text-neutral-500 dark:text-neutral-400">{label}</span>}
      {children}
    </label>
  );
}

export function Input(props) {
  return <input className={baseInput} {...props} />;
}

export function Textarea(props) {
  return <textarea className={`${baseInput} min-h-20 resize-y`} {...props} />;
}

export function Select({ children, ...props }) {
  return (
    <select className={baseInput} {...props}>
      {children}
    </select>
  );
}
