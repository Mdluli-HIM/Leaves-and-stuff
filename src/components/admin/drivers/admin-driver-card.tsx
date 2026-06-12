"use client";

import { Mail, Phone, ShieldCheck, Truck, UserRound } from "lucide-react";
import { AdminDriver } from "@/types/admin-driver";
import { cn } from "@/lib/cn";
import { useUpdateDriverStatus } from "@/hooks/use-admin-drivers";

function statusClass(status: string) {
  if (status === "ACTIVE") return "bg-green-100 text-green-800";
  if (status === "DISABLED") return "bg-red-100 text-red-800";
  return "bg-[var(--retail-gold)] text-white";
}

export function AdminDriverCard({ driver }: { driver: AdminDriver }) {
  const updateStatus = useUpdateDriverStatus();
  const isActive = driver.status === "ACTIVE";

  function toggleStatus() {
    updateStatus.mutate({
      driverId: driver.id,
      status: isActive ? "DISABLED" : "ACTIVE",
    });
  }

  return (
    <article className="grid gap-5 border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)] md:grid-cols-[1fr_auto]">
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <span
            className={cn(
              "px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em]",
              statusClass(driver.status),
            )}
          >
            {driver.status}
          </span>

          <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
            Driver
          </span>
        </div>

        <div className="mt-5 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
            <UserRound className="h-7 w-7 text-[var(--retail-gold)]" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[34px] font-black leading-[0.88] tracking-[-0.08em] text-[var(--retail-black)] md:text-[44px]">
              {driver.firstName} {driver.lastName}
            </h3>

            <p className="mt-3 text-sm font-bold text-[var(--retail-muted)]">
              Delivery team member
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="border border-[var(--retail-line)] bg-white p-4">
            <Mail className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 truncate text-sm font-black">{driver.email}</p>
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-4">
            <Phone className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 truncate text-sm font-black">
              {driver.phone || "No phone number"}
            </p>
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-4">
            <ShieldCheck className="h-5 w-5 text-[var(--retail-gold)]" />
            <p className="mt-3 truncate text-sm font-black">
              {driver.assignedOrders?.length ?? 0} assigned orders
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-row items-end justify-between gap-5 border-t border-[var(--retail-line)] pt-5 md:flex-col md:border-l md:border-t-0 md:pl-5 md:pt-0">
        <Truck className="h-8 w-8 text-[var(--retail-gold)]" />

        <button
          onClick={toggleStatus}
          disabled={updateStatus.isPending}
          className={cn(
            "h-12 px-5 text-[12px] font-black uppercase tracking-[0.12em] text-white disabled:opacity-50",
            isActive ? "bg-red-700" : "bg-[var(--retail-charcoal)]",
          )}
        >
          {updateStatus.isPending
            ? "Updating..."
            : isActive
              ? "Disable"
              : "Activate"}
        </button>
      </div>
    </article>
  );
}
