export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-200 px-6 py-12 text-center dark:border-neutral-800">
      {Icon && <Icon size={28} className="mb-1 text-neutral-300 dark:text-neutral-600" />}
      <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{title}</p>
      {description && <p className="max-w-sm text-sm text-neutral-400">{description}</p>}
      {action}
    </div>
  );
}
