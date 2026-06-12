"use client";

import { FormEvent } from "react";
import { MapPin, Save, Store, Truck } from "lucide-react";
import { AdminStore } from "@/types/admin-store";
import { useUpdateAdminStoreSettings } from "@/hooks/use-admin-store-settings";

function centsToRand(value: number) {
  return String(Math.round(value / 100));
}

function randToCents(value: FormDataEntryValue | null) {
  const amount = Number(value || 0);
  return Math.round(amount * 100);
}

function numberOrNull(value: FormDataEntryValue | null) {
  if (value === null || value === "") return null;

  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return null;
  }

  return parsed;
}

export function StoreSettingsForm({ store }: { store: AdminStore }) {
  const updateSettings = useUpdateAdminStoreSettings();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    await updateSettings.mutateAsync({
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      address: String(formData.get("address") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      province: String(formData.get("province") || "").trim(),
      latitude: numberOrNull(formData.get("latitude")),
      longitude: numberOrNull(formData.get("longitude")),
      pickupEnabled: formData.get("pickupEnabled") === "on",
      deliveryEnabled: formData.get("deliveryEnabled") === "on",
      deliveryRadiusKm: Number(formData.get("deliveryRadiusKm") || 0),
      deliveryFeeCents: randToCents(formData.get("deliveryFee")),
      freeDeliveryThresholdCents: randToCents(
        formData.get("freeDeliveryThreshold"),
      ),
      minimumDeliveryOrderCents: randToCents(
        formData.get("minimumDeliveryOrder"),
      ),
    });
  }

  return (
    <form key={store.id} onSubmit={handleSubmit} className="space-y-6">
      <section className="premium-card p-5 md:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
            <Store className="h-6 w-6 text-[var(--retail-gold)]" />
          </div>

          <div>
            <p className="premium-eyebrow">Store identity</p>

            <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
              Public store details.
            </h2>

            <p className="mt-4 max-w-[640px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
              These details appear across the customer website, checkout and
              delivery information.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Store name
            </span>

            <input
              name="name"
              defaultValue={store.name}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Email
            </span>

            <input
              name="email"
              type="email"
              defaultValue={store.email}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Phone
            </span>

            <input
              name="phone"
              defaultValue={store.phone}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              required
            />
          </label>
        </div>
      </section>

      <section className="premium-card p-5 md:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
            <MapPin className="h-6 w-6 text-[var(--retail-gold)]" />
          </div>

          <div>
            <p className="premium-eyebrow">Store location</p>

            <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
              Address and coordinates.
            </h2>

            <p className="mt-4 max-w-[640px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
              Coordinates are used for delivery radius checks and distance
              calculations.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Address
            </span>

            <input
              name="address"
              defaultValue={store.address}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              City
            </span>

            <input
              name="city"
              defaultValue={store.city}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Province
            </span>

            <input
              name="province"
              defaultValue={store.province}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Latitude
            </span>

            <input
              name="latitude"
              type="number"
              step="any"
              defaultValue={store.latitude ?? ""}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              placeholder="-26.2041"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              Longitude
            </span>

            <input
              name="longitude"
              type="number"
              step="any"
              defaultValue={store.longitude ?? ""}
              className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
              placeholder="28.0473"
            />
          </label>
        </div>
      </section>

      <section className="premium-card-dark p-5 md:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15">
            <Truck className="h-6 w-6 text-[var(--retail-gold)]" />
          </div>

          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
              Delivery rules
            </p>

            <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
              Control checkout rules.
            </h2>

            <p className="mt-4 max-w-[640px] text-sm font-bold leading-snug text-white/60">
              These settings decide if customers can choose delivery, how far
              the store delivers and how fees are calculated.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <label className="flex items-center justify-between gap-4 border border-white/15 p-4">
            <div>
              <p className="text-sm font-black">Pickup enabled</p>
              <p className="mt-1 text-xs font-bold text-white/50">
                Customers can collect from the store.
              </p>
            </div>

            <input
              name="pickupEnabled"
              type="checkbox"
              defaultChecked={store.pickupEnabled}
              className="h-5 w-5 accent-[var(--retail-gold)]"
            />
          </label>

          <label className="flex items-center justify-between gap-4 border border-white/15 p-4">
            <div>
              <p className="text-sm font-black">Delivery enabled</p>
              <p className="mt-1 text-xs font-bold text-white/50">
                Customers can request delivery.
              </p>
            </div>

            <input
              name="deliveryEnabled"
              type="checkbox"
              defaultChecked={store.deliveryEnabled}
              className="h-5 w-5 accent-[var(--retail-gold)]"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
              Delivery radius km
            </span>

            <input
              name="deliveryRadiusKm"
              type="number"
              min="0"
              step="0.1"
              defaultValue={store.deliveryRadiusKm}
              className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
              Delivery fee R
            </span>

            <input
              name="deliveryFee"
              type="number"
              min="0"
              defaultValue={centsToRand(store.deliveryFeeCents)}
              className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
              Free delivery from R
            </span>

            <input
              name="freeDeliveryThreshold"
              type="number"
              min="0"
              defaultValue={centsToRand(store.freeDeliveryThresholdCents)}
              className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-white/45">
              Minimum delivery order R
            </span>

            <input
              name="minimumDeliveryOrder"
              type="number"
              min="0"
              defaultValue={centsToRand(store.minimumDeliveryOrderCents)}
              className="h-12 w-full border border-white/15 bg-white px-4 text-sm font-bold text-[var(--retail-black)]"
              required
            />
          </label>
        </div>
      </section>

      {updateSettings.isError ? (
        <p className="border border-red-200 bg-red-50 px-5 py-4 text-sm font-bold text-red-700">
          Store settings could not be updated. Check the required fields.
        </p>
      ) : null}

      {updateSettings.isSuccess ? (
        <p className="border border-green-200 bg-green-50 px-5 py-4 text-sm font-bold text-green-700">
          Store settings updated successfully.
        </p>
      ) : null}

      <button
        disabled={updateSettings.isPending}
        className="premium-button-gold flex h-14 w-full items-center justify-center gap-2 text-sm disabled:opacity-50 md:max-w-[280px]"
      >
        <Save className="h-5 w-5" />
        {updateSettings.isPending ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}
