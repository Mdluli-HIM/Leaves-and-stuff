"use client";

import { CheckCircle2, MapPin } from "lucide-react";
import { CustomerAddress } from "@/types/address";
import { cn } from "@/lib/cn";

export function AddressCard({
  address,
  selected,
  onSelect,
}: {
  address: CustomerAddress;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "w-full rounded-[26px] p-5 text-left transition",
        selected
          ? "bg-[var(--yellow)] text-[var(--text-main)]"
          : "bg-[var(--surface)] text-[var(--text-main)] hover:bg-white",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/60">
            <MapPin className="h-5 w-5" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-black tracking-[-0.04em]">
                {address.label}
              </h3>

              {address.isDefault ? (
                <span className="rounded-full bg-[#263020] px-2 py-1 text-[9px] font-black uppercase text-[var(--cream)]">
                  Default
                </span>
              ) : null}
            </div>

            <p className="mt-1 text-sm font-bold opacity-80">
              {address.recipientName} • {address.phone}
            </p>

            <p className="mt-2 text-sm font-bold leading-snug opacity-80">
              {address.line1}
              {address.line2 ? `, ${address.line2}` : ""}, {address.city},{" "}
              {address.province}
            </p>

            {address.instructions ? (
              <p className="mt-2 text-xs font-black uppercase tracking-[0.1em] opacity-70">
                {address.instructions}
              </p>
            ) : null}
          </div>
        </div>

        {selected ? <CheckCircle2 className="h-6 w-6 shrink-0" /> : null}
      </div>
    </button>
  );
}
