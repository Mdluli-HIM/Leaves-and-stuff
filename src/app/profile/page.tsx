"use client";

import { FormEvent, useState } from "react";
import { Home, Mail, MapPin, Phone, Plus, Save, UserRound } from "lucide-react";
import { CustomerShell } from "@/components/customer/customer-shell";
import {
  useAccountAddresses,
  useAccountProfile,
  useCreateAccountAddress,
  useSetDefaultAddress,
  useUpdateAccountProfile,
} from "@/hooks/use-account";
import { PremiumSelect } from "@/components/ui/premium-select";

export default function ProfilePage() {
  const { data: account, isLoading: isProfileLoading } = useAccountProfile();
  const { data: addresses = [], isLoading: isAddressesLoading } =
    useAccountAddresses();

  const updateProfile = useUpdateAccountProfile();
  const createAddress = useCreateAccountAddress();
  const setDefaultAddress = useSetDefaultAddress();

  const [showAddressForm, setShowAddressForm] = useState(false);

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    await updateProfile.mutateAsync({
      displayName: String(formData.get("displayName") || "").trim(),
      defaultPhone: String(formData.get("defaultPhone") || "").trim(),
      marketingOptIn: formData.get("marketingOptIn") === "on",
      preferredContactMethod: String(
        formData.get("preferredContactMethod") || "WHATSAPP",
      ),
    });
  }

  async function handleAddressSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    await createAddress.mutateAsync({
      label: String(formData.get("label") || "").trim(),
      recipientName: String(formData.get("recipientName") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      line1: String(formData.get("line1") || "").trim(),
      line2: String(formData.get("line2") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      province: String(formData.get("province") || "").trim(),
      postalCode: String(formData.get("postalCode") || "").trim(),
      latitude: null,
      longitude: null,
      instructions: String(formData.get("instructions") || "").trim(),
      isDefault: formData.get("isDefault") === "on",
    });

    event.currentTarget.reset();
    setShowAddressForm(false);
  }

  const fullName = `${account?.user.firstName ?? ""} ${
    account?.user.lastName ?? ""
  }`.trim();

  return (
    <CustomerShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <p className="premium-eyebrow">Customer account</p>

        <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
          Profile
        </h1>

        <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
          Manage your personal details, preferred contact method, delivery
          address and checkout information.
        </p>
      </header>

      {isProfileLoading ? (
        <div className="space-y-5">
          <div className="h-72 animate-pulse border border-[var(--retail-line)] bg-white" />
          <div className="h-72 animate-pulse border border-[var(--retail-line)] bg-white" />
        </div>
      ) : null}

      {account ? (
        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <article className="premium-card p-5">
            <UserRound className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Customer
            </p>

            <h2 className="mt-2 text-[34px] font-black leading-none tracking-[-0.08em]">
              {fullName || "Customer"}
            </h2>
          </article>

          <article className="premium-card p-5">
            <Mail className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Email
            </p>

            <h2 className="mt-2 truncate text-[20px] font-black tracking-[-0.04em]">
              {account.user.email}
            </h2>
          </article>

          <article className="premium-card-dark p-5">
            <Phone className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
              Phone
            </p>

            <h2 className="mt-2 text-[28px] font-black leading-none tracking-[-0.08em]">
              {account.profile?.defaultPhone || account.user.phone || "Not set"}
            </h2>
          </article>
        </section>
      ) : null}

      {account ? (
        <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <form
            onSubmit={handleProfileSubmit}
            className="premium-card p-5 md:p-7"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                <UserRound className="h-6 w-6 text-[var(--retail-gold)]" />
              </div>

              <div>
                <p className="premium-eyebrow">Personal details</p>

                <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                  Account identity.
                </h2>

                <p className="mt-4 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                  Keep your contact details accurate so delivery and order
                  updates reach you.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <label>
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                  Display name
                </span>

                <input
                  name="displayName"
                  defaultValue={account.profile?.displayName || fullName}
                  className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                  required
                />
              </label>

              <label>
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                  Phone
                </span>

                <input
                  name="defaultPhone"
                  defaultValue={
                    account.profile?.defaultPhone || account.user.phone || ""
                  }
                  className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                  required
                />
              </label>

              <label>
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                  Preferred contact method
                </span>

                <PremiumSelect
                  name="preferredContactMethod"
                  defaultValue={
                    account.profile?.preferredContactMethod || "WHATSAPP"
                  }
                  options={[
                    { label: "WhatsApp", value: "WHATSAPP" },
                    { label: "SMS", value: "SMS" },
                    { label: "Email", value: "EMAIL" },
                  ]}
                />
              </label>

              <label className="flex items-center justify-between gap-4 border border-[var(--retail-line)] p-4">
                <div>
                  <p className="text-sm font-black">Marketing opt-in</p>
                  <p className="mt-1 text-xs font-bold text-[var(--retail-muted)]">
                    Receive product drops, deals and store updates.
                  </p>
                </div>

                <input
                  name="marketingOptIn"
                  type="checkbox"
                  defaultChecked={account.profile?.marketingOptIn ?? false}
                  className="h-5 w-5 accent-[var(--retail-gold)]"
                />
              </label>
            </div>

            {updateProfile.isSuccess ? (
              <p className="mt-4 border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
                Profile updated.
              </p>
            ) : null}

            {updateProfile.isError ? (
              <p className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                Profile could not be updated.
              </p>
            ) : null}

            <button
              disabled={updateProfile.isPending}
              className="premium-button-dark mt-5 flex h-14 items-center gap-2 px-6 text-sm disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {updateProfile.isPending ? "Saving..." : "Save profile"}
            </button>
          </form>

          <section>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="premium-eyebrow">Delivery addresses</p>
                <h2 className="mt-2 text-[44px] font-black leading-none tracking-[-0.08em]">
                  Saved addresses
                </h2>
              </div>

              <button
                onClick={() => setShowAddressForm((value) => !value)}
                className="premium-button-dark flex h-12 items-center gap-2 px-5 text-xs"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>

            {showAddressForm ? (
              <form
                onSubmit={handleAddressSubmit}
                className="mb-4 border border-[var(--retail-line)] bg-white p-5"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    name="label"
                    placeholder="Label e.g. Home"
                    className="premium-input-soft h-12 px-4 text-sm font-bold"
                    required
                  />

                  <input
                    name="recipientName"
                    placeholder="Recipient name"
                    className="premium-input-soft h-12 px-4 text-sm font-bold"
                    required
                  />

                  <input
                    name="phone"
                    placeholder="Phone"
                    className="premium-input-soft h-12 px-4 text-sm font-bold"
                    required
                  />

                  <input
                    name="postalCode"
                    placeholder="Postal code"
                    className="premium-input-soft h-12 px-4 text-sm font-bold"
                    required
                  />

                  <input
                    name="line1"
                    placeholder="Address line 1"
                    className="premium-input-soft h-12 px-4 text-sm font-bold md:col-span-2"
                    required
                  />

                  <input
                    name="line2"
                    placeholder="Address line 2 optional"
                    className="premium-input-soft h-12 px-4 text-sm font-bold md:col-span-2"
                  />

                  <input
                    name="city"
                    placeholder="City"
                    className="premium-input-soft h-12 px-4 text-sm font-bold"
                    required
                  />

                  <input
                    name="province"
                    placeholder="Province"
                    className="premium-input-soft h-12 px-4 text-sm font-bold"
                    required
                  />

                  <input
                    name="instructions"
                    placeholder="Delivery instructions optional"
                    className="premium-input-soft h-12 px-4 text-sm font-bold md:col-span-2"
                  />
                </div>

                <label className="mt-4 flex items-center justify-between border border-[var(--retail-line)] p-4">
                  <span className="text-sm font-black">
                    Make this my default address
                  </span>
                  <input
                    name="isDefault"
                    type="checkbox"
                    className="h-5 w-5 accent-[var(--retail-gold)]"
                  />
                </label>

                <button
                  disabled={createAddress.isPending}
                  className="premium-button-gold mt-4 flex h-12 items-center px-5 text-xs disabled:opacity-50"
                >
                  {createAddress.isPending ? "Saving..." : "Save address"}
                </button>
              </form>
            ) : null}

            {isAddressesLoading ? (
              <div className="h-64 animate-pulse border border-[var(--retail-line)] bg-white" />
            ) : null}

            {!isAddressesLoading && addresses.length > 0 ? (
              <div className="space-y-4">
                {addresses.map((address) => (
                  <article
                    key={address.id}
                    className="border border-[var(--retail-line)] bg-white p-5 transition hover:border-[var(--retail-black)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap gap-2">
                          <span className="bg-[var(--retail-charcoal)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                            {address.label}
                          </span>

                          {address.isDefault ? (
                            <span className="bg-[var(--retail-gold)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
                              Default
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-4 text-[28px] font-black tracking-[-0.07em]">
                          {address.recipientName}
                        </h3>

                        <p className="mt-2 text-sm font-bold leading-snug text-[var(--retail-muted)]">
                          {address.line1}
                          {address.line2 ? `, ${address.line2}` : ""}
                          <br />
                          {address.city}, {address.province},{" "}
                          {address.postalCode}
                        </p>

                        {address.instructions ? (
                          <p className="mt-3 text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-gold)]">
                            {address.instructions}
                          </p>
                        ) : null}
                      </div>

                      <MapPin className="h-6 w-6 shrink-0 text-[var(--retail-gold)]" />
                    </div>

                    {!address.isDefault ? (
                      <button
                        onClick={() => setDefaultAddress.mutate(address.id)}
                        className="mt-5 border border-[var(--retail-line)] px-4 py-3 text-[11px] font-black uppercase tracking-[0.12em] transition hover:border-[var(--retail-black)]"
                      >
                        Set default
                      </button>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}

            {!isAddressesLoading && addresses.length === 0 ? (
              <section className="premium-card px-6 py-14 text-center">
                <Home className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />
                <h3 className="mt-5 text-[40px] font-black leading-[0.86] tracking-[-0.08em]">
                  No addresses yet.
                </h3>
                <p className="mx-auto mt-4 max-w-[360px] text-sm font-bold text-[var(--retail-muted)]">
                  Add your delivery address to make checkout faster.
                </p>
              </section>
            ) : null}
          </section>
        </section>
      ) : null}
    </CustomerShell>
  );
}
