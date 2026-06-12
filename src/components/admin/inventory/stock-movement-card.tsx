import { ArrowRightLeft } from "lucide-react";
import { StockMovement } from "@/types/admin-inventory";

export function StockMovementCard({ movement }: { movement: StockMovement }) {
  return (
    <article className="rounded-[24px] bg-[var(--surface)] p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--yellow)]">
          <ArrowRightLeft className="h-5 w-5" />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-black tracking-[-0.03em]">
            {movement.product?.name || movement.productId}
          </p>

          <p className="mt-1 text-xs font-bold text-[var(--text-muted)]">
            {movement.type.replaceAll("_", " ")} • {movement.quantity}
          </p>

          <p className="mt-1 text-xs font-bold text-[var(--text-muted)]">
            Stock: {movement.beforeQuantityOnHand} →{" "}
            {movement.afterQuantityOnHand}
          </p>

          {movement.note ? (
            <p className="mt-2 text-xs font-black uppercase tracking-[0.08em] text-[var(--olive-dark)]">
              {movement.note}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
