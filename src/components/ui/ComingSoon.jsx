export function ComingSoon({ icon: Icon, title, description }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-2 py-24 text-center">
      {Icon && <Icon size={28} className="mb-1 text-neutral-300 dark:text-neutral-600" />}
      <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{title}</p>
      <p className="text-sm text-neutral-400">{description}</p>
    </div>
  );
}
