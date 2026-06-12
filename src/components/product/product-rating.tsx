import { Star } from "lucide-react";

type ProductRatingProps = {
  rating: number;
  reviewCount?: number;
  compact?: boolean;
};

export function ProductRating({
  rating,
  reviewCount,
  compact = false,
}: ProductRatingProps) {
  const roundedRating = Math.round(rating);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-0.5 text-[var(--retail-gold)]">
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index < roundedRating;

          return (
            <Star
              key={index}
              className={compact ? "h-3 w-3" : "h-4 w-4"}
              fill={filled ? "currentColor" : "none"}
              strokeWidth={2}
            />
          );
        })}
      </div>

      {!compact ? (
        <p className="text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-muted)]">
          {rating.toFixed(1)}
          {typeof reviewCount === "number" ? ` · ${reviewCount} reviews` : ""}
        </p>
      ) : null}
    </div>
  );
}
