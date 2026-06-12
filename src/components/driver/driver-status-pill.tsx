import { cn } from "@/lib/cn";

export function DriverStatusPill({ status }: { status: string }) {
  const cleanStatus = status.replaceAll("_", " ");

  const isActive =
    status === "OUT_FOR_DELIVERY" ||
    status === "CONFIRMED" ||
    status === "PACKING";

  const isDone = status === "DELIVERED" || status === "COLLECTED";
  const isFailed = status === "DELIVERY_FAILED" || status === "CANCELLED";

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.08em]",
        isDone && "bg-green-100 text-green-700",
        isFailed && "bg-red-100 text-red-700",
        isActive && "bg-[var(--yellow)] text-[var(--text-main)]",
        !isDone &&
          !isFailed &&
          !isActive &&
          "bg-[var(--app-bg-soft)] text-[var(--olive-dark)]",
      )}
    >
      {cleanStatus}
    </span>
  );
}
