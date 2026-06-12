import { LucideIcon } from "lucide-react";
import Link from "next/link";

type PremiumEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
};

export function PremiumEmptyState({
  icon: Icon,
  title,
  description,
  actionHref,
  actionLabel,
}: PremiumEmptyStateProps) {
  return (
    <section className="premium-card px-6 py-20 text-center">
      <Icon className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

      <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em] text-[var(--retail-black)]">
        {title}
      </h2>

      <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
        {description}
      </p>

      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
        >
          {actionLabel}
        </Link>
      ) : null}
    </section>
  );
}
