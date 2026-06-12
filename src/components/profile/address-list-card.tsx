"use client";

import { CheckCircle2, MapPin } from "lucide-react";
import { CustomerAddress } from "@/types/address";
import { useSetDefaultAddress } from "@/hooks/use-addresses";
import { cn } from "@/lib/cn";

export function AddressListCard({ address }: { address: CustomerAddress }) {
  const setDefault = useSetDefaultAddress();

  return (
    <article
      className={cn(
        "rounded-[28px] p-5 transition",
        address.isDefault
          ? "bg-[var(--yellow)] text-[var(--text-main)]"
          : "bg-[var(--surface)] text-[var(--text-main)]",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/60">
            <MapPin className="h-5 w-5" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-black tracking-[-0.05em]">
                {address.label}
              </h3>

              {address.isDefault ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#263020] px-3 py-1 text-[10px] font-black uppercase text-[var(--cream)]">
                  <CheckCircle2 className="h-3 w-3" />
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
              <p className="mt-3 text-xs font-black uppercase tracking-[0.1em] opacity-70">
                {address.instructions}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {!address.isDefault ? (
        <button
          onClick={() => setDefault.mutate(address.id)}
          disabled={setDefault.isPending}
          className="mt-5 h-11 rounded-full bg-[#263020] px-5 text-sm font-black text-[var(--cream)] disabled:opacity-60"
        >
          {setDefault.isPending ? "Updating..." : "Set as default"}
        </button>
      ) : null}
    </article>
  );
}
