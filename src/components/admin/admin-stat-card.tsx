import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export function AdminStatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: ReactNode;
  hint: string;
  icon: LucideIcon;
}) {
  return (
    <article className="border border-[var(--border-soft)] bg-white p-5 shadow-none">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {label}
          </p>

          <h3 className="mt-3 truncate text-[34px] font-black leading-none tracking-[-0.07em] text-[var(--text-main)] md:text-[38px]">
            {value}
          </h3>

          <p className="mt-3 max-w-[210px] text-sm font-bold leading-snug text-[var(--text-muted)]">
            {hint}
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--gold)] text-white">
          <Icon className="h-5 w-5" strokeWidth={2.5} />
        </div>
      </div>
    </article>
  );
}
