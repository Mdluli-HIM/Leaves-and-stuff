export function getPremiumStatusClass(status: string) {
  const value = status.toUpperCase();

  if (
    value === "PAID" ||
    value === "DELIVERED" ||
    value === "COLLECTED" ||
    value === "ACTIVE" ||
    value === "AVAILABLE" ||
    value === "IN_STOCK"
  ) {
    return "border border-[var(--retail-line)] bg-white text-[var(--retail-black)]";
  }

  if (
    value === "UNPAID" ||
    value === "PENDING" ||
    value === "CONFIRMED" ||
    value === "PACKING" ||
    value === "OUT_FOR_DELIVERY" ||
    value === "LOW_STOCK"
  ) {
    return "bg-[var(--retail-gold)] text-white";
  }

  if (
    value === "CANCELLED" ||
    value === "DELIVERY_FAILED" ||
    value === "FAILED" ||
    value === "DISABLED" ||
    value === "SOLD_OUT"
  ) {
    return "bg-[var(--retail-charcoal)] text-white";
  }

  return "border border-[var(--retail-line)] bg-white text-[var(--retail-muted)]";
}

export function formatStatusLabel(status: string) {
  return status.replaceAll("_", " ");
}
