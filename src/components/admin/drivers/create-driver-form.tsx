"use client";

import { FormEvent, useState } from "react";
import { Plus, UserRound } from "lucide-react";
import { useCreateAdminDriver } from "@/hooks/use-admin-drivers";

export function CreateDriverForm() {
  const createDriver = useCreateAdminDriver();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+27821234567");
  const [password, setPassword] = useState("DriverPassword123!");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await createDriver.mutateAsync({
      firstName,
      lastName,
      email,
      phone,
      password,
    });

    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("+27821234567");
    setPassword("DriverPassword123!");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[var(--retail-line)] bg-white p-5"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
          <UserRound className="h-6 w-6 text-[var(--retail-gold)]" />
        </div>

        <div>
          <p className="premium-eyebrow">Create driver</p>

          <h2 className="mt-2 text-[38px] font-black leading-[0.88] tracking-[-0.08em]">
            Add delivery access.
          </h2>

          <p className="mt-3 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            Create a driver account that can log into the delivery dashboard.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            First name
          </span>

          <input
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
            required
          />
        </label>

        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Last name
          </span>

          <input
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
            required
          />
        </label>

        <label className="md:col-span-2">
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Email
          </span>

          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
            placeholder="driver@example.com"
            required
          />
        </label>

        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Phone
          </span>

          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
            required
          />
        </label>

        <label>
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            Password
          </span>

          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="text"
            className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
            required
          />
        </label>
      </div>

      {createDriver.isError ? (
        <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          Driver could not be created. Check if the email already exists.
        </p>
      ) : null}

      {createDriver.isSuccess ? (
        <p className="mt-4 border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
          Driver created.
        </p>
      ) : null}

      <button
        disabled={createDriver.isPending}
        className="premium-button-dark mt-5 flex h-14 items-center gap-2 px-6 text-sm disabled:opacity-50"
      >
        <Plus className="h-4 w-4" />
        {createDriver.isPending ? "Creating..." : "Create driver"}
      </button>
    </form>
  );
}
