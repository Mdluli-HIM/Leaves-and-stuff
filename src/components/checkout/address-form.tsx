"use client";

import { FormEvent, useState } from "react";
import { useCreateAddress } from "@/hooks/use-addresses";
import { CustomerAddress } from "@/types/address";

export function AddressForm({
  onCreated,
}: {
  onCreated: (address: CustomerAddress) => void;
}) {
  const createAddress = useCreateAddress();

  const [label, setLabel] = useState("Home");
  const [recipientName, setRecipientName] = useState("");
  const [phone, setPhone] = useState("+27821234567");
  const [line1, setLine1] = useState("100 Main Street");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("Johannesburg");
  const [province, setProvince] = useState("Gauteng");
  const [postalCode, setPostalCode] = useState("2001");
  const [instructions, setInstructions] = useState("Call when outside.");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const address = await createAddress.mutateAsync({
      label,
      recipientName,
      phone,
      line1,
      line2,
      city,
      province,
      postalCode,
      latitude: -26.205,
      longitude: 28.048,
      instructions,
      isDefault: true,
    });

    onCreated(address);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[30px] bg-[var(--surface)] p-5 md:p-6"
    >
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
        New delivery address
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Label
          </span>
          <input
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Recipient
          </span>
          <input
            value={recipientName}
            onChange={(event) => setRecipientName(event.target.value)}
            placeholder="Customer name"
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Phone
          </span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            City
          </span>
          <input
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            required
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Address line 1
          </span>
          <input
            value={line1}
            onChange={(event) => setLine1(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            required
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Address line 2
          </span>
          <input
            value={line2}
            onChange={(event) => setLine2(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Province
          </span>
          <input
            value={province}
            onChange={(event) => setProvince(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Postal code
          </span>
          <input
            value={postalCode}
            onChange={(event) => setPostalCode(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Instructions
          </span>
          <input
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
          />
        </label>
      </div>

      <button
        disabled={createAddress.isPending}
        className="mt-5 h-14 w-full rounded-full bg-[var(--yellow)] text-base font-black text-[var(--text-main)] disabled:opacity-60"
      >
        {createAddress.isPending ? "Saving address..." : "Save address"}
      </button>
    </form>
  );
}
