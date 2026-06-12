export function SectionHeader({
  title,
  action = "All",
}: {
  title: string;
  action?: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between px-1">
      <h2 className="text-[24px] font-black tracking-[-0.04em] text-[var(--text-main)]">
        {title}
      </h2>

      <button className="text-sm font-black text-[var(--text-main)]">
        {action} <span className="text-[16px]">›</span>
      </button>
    </div>
  );
}
