"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CreditCard,
  Home,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { CustomerShell } from "@/components/customer/customer-shell";
import { useAccountAddresses, useAccountProfile } from "@/hooks/use-account";
import { useCart } from "@/hooks/use-cart";
import { useCheckout } from "@/hooks/use-checkout";
import { formatMoney } from "@/lib/format-money";

export default function CheckoutPage() {
  const { data: cart, isLoading: isCartLoading } = useCart();
  const { data: account } = useAccountProfile();
  const { data: addresses = [], isLoading: isAddressesLoading } =
    useAccountAddresses();

  const checkout = useCheckout();

  const [fulfillmentType, setFulfillmentType] = useState<"DELIVERY" | "PICKUP">(
    "DELIVERY",
  );

  const [selectedAddressId, setSelectedAddressId] = useState("");

  const items = cart?.items ?? [];
  const subtotalCents = cart?.subtotalCents ?? 0;
  const totalItems = cart?.totalItems ?? 0;

  const defaultAddress = useMemo(() => {
    return addresses.find((address) => address.isDefault) || addresses[0];
  }, [addresses]);

  const activeAddressId = selectedAddressId || defaultAddress?.id || "";

  const deliveryFeeCents = fulfillmentType === "DELIVERY" ? 0 : 0;
  const totalCents = subtotalCents + deliveryFeeCents;

  const paymentMethod =
    fulfillmentType === "DELIVERY" ? "TAP_ON_DELIVERY" : "CARD_ON_PICKUP";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const notes = String(formData.get("notes") || "").trim();
    const addressId = String(formData.get("addressId") || activeAddressId);

    await checkout.mutateAsync({
      fulfillmentType,
      addressId: fulfillmentType === "DELIVERY" ? addressId : undefined,
      paymentMethod:
        fulfillmentType === "DELIVERY" ? "TAP_ON_DELIVERY" : "CARD_ON_PICKUP",
      notes,
    });
  }

  const checkoutDisabled =
    checkout.isPending ||
    items.length === 0 ||
    (fulfillmentType === "DELIVERY" && !activeAddressId);

  return (
    <CustomerShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
          <Link
            href="/cart"
            className="mb-8 inline-flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] transition hover:text-[var(--retail-gold)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to cart
          </Link>

          <p className="premium-eyebrow">Secure checkout</p>

          <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[96px]">
            Checkout
          </h1>

          <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
            Confirm your order details. No online payment gateway is needed —
            payment happens by tap machine on delivery or collection.
          </p>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <article className="premium-card p-5">
            <ShoppingBag className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Items
            </p>

            <h2 className="mt-2 text-[48px] font-black leading-none tracking-[-0.08em]">
              {isCartLoading ? "—" : totalItems}
            </h2>
          </article>

          <article className="premium-card p-5">
            <CreditCard className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
              Payment method
            </p>

            <h2 className="mt-2 text-[24px] font-black leading-none tracking-[-0.07em]">
              {paymentMethod.replaceAll("_", " ")}
            </h2>
          </article>

          <article className="premium-card-dark p-5">
            <PackageCheck className="h-6 w-6 text-[var(--retail-gold)]" />

            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.16em] text-white/50">
              Total
            </p>

            <h2 className="mt-2 text-[38px] font-black leading-none tracking-[-0.08em]">
              {formatMoney(totalCents)}
            </h2>
          </article>
        </section>

        {isCartLoading ? (
          <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
            <div className="h-[520px] animate-pulse border border-[var(--retail-line)] bg-white" />
            <div className="h-[420px] animate-pulse border border-[var(--retail-line)] bg-white" />
          </section>
        ) : null}

        {!isCartLoading && items.length === 0 ? (
          <section className="premium-card px-6 py-20 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

            <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
              Your cart is empty.
            </h2>

            <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
              Add products to your cart before checkout.
            </p>

            <Link
              href="/shop"
              className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
            >
              Shop products
            </Link>
          </section>
        ) : null}

        {!isCartLoading && items.length > 0 ? (
          <form
            onSubmit={handleSubmit}
            className="grid gap-6 xl:grid-cols-[1fr_420px]"
          >
            <div className="space-y-6">
              <section className="premium-card p-5 md:p-7">
                <p className="premium-eyebrow">Fulfillment</p>

                <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                  Choose delivery or pickup.
                </h2>

                <p className="mt-4 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                  Delivery orders are paid using the driver’s tap machine.
                  Pickup orders are paid at collection.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType("DELIVERY")}
                    className={`border p-5 text-left transition ${
                      fulfillmentType === "DELIVERY"
                        ? "border-[var(--retail-black)] bg-[var(--retail-charcoal)] text-white"
                        : "border-[var(--retail-line)] bg-white text-[var(--retail-black)] hover:border-[var(--retail-black)]"
                    }`}
                  >
                    <Truck
                      className={`h-7 w-7 ${
                        fulfillmentType === "DELIVERY"
                          ? "text-[var(--retail-gold)]"
                          : "text-[var(--retail-gold)]"
                      }`}
                    />

                    <h3 className="mt-6 text-[32px] font-black leading-[0.9] tracking-[-0.08em]">
                      Delivery
                    </h3>

                    <p
                      className={`mt-3 text-sm font-bold leading-snug ${
                        fulfillmentType === "DELIVERY"
                          ? "text-white/60"
                          : "text-[var(--retail-muted)]"
                      }`}
                    >
                      Driver arrives with the tap machine.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillmentType("PICKUP")}
                    className={`border p-5 text-left transition ${
                      fulfillmentType === "PICKUP"
                        ? "border-[var(--retail-black)] bg-[var(--retail-charcoal)] text-white"
                        : "border-[var(--retail-line)] bg-white text-[var(--retail-black)] hover:border-[var(--retail-black)]"
                    }`}
                  >
                    <Home className="h-7 w-7 text-[var(--retail-gold)]" />

                    <h3 className="mt-6 text-[32px] font-black leading-[0.9] tracking-[-0.08em]">
                      Pickup
                    </h3>

                    <p
                      className={`mt-3 text-sm font-bold leading-snug ${
                        fulfillmentType === "PICKUP"
                          ? "text-white/60"
                          : "text-[var(--retail-muted)]"
                      }`}
                    >
                      Collect and pay at the store.
                    </p>
                  </button>
                </div>
              </section>

              {fulfillmentType === "DELIVERY" ? (
                <section className="premium-card p-5 md:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                      <MapPin className="h-6 w-6 text-[var(--retail-gold)]" />
                    </div>

                    <div>
                      <p className="premium-eyebrow">Delivery address</p>

                      <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                        Where should we deliver?
                      </h2>

                      <p className="mt-4 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                        Select one of your saved delivery addresses.
                      </p>
                    </div>
                  </div>

                  {isAddressesLoading ? (
                    <div className="mt-8 h-32 animate-pulse border border-[var(--retail-line)] bg-white" />
                  ) : null}

                  {!isAddressesLoading && addresses.length > 0 ? (
                    <div className="mt-8 space-y-3">
                      {addresses.map((address) => (
                        <label
                          key={address.id}
                          className={`block cursor-pointer border p-5 transition ${
                            activeAddressId === address.id
                              ? "border-[var(--retail-black)] bg-[#efeeeb]"
                              : "border-[var(--retail-line)] bg-white hover:border-[var(--retail-black)]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="addressId"
                            value={address.id}
                            checked={activeAddressId === address.id}
                            onChange={() => setSelectedAddressId(address.id)}
                            className="sr-only"
                          />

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
                            </div>

                            <MapPin className="h-6 w-6 shrink-0 text-[var(--retail-gold)]" />
                          </div>
                        </label>
                      ))}
                    </div>
                  ) : null}

                  {!isAddressesLoading && addresses.length === 0 ? (
                    <div className="mt-8 border border-[var(--retail-line)] bg-white p-6 text-center">
                      <MapPin className="mx-auto h-8 w-8 text-[var(--retail-gold)]" />

                      <h3 className="mt-4 text-[34px] font-black leading-[0.88] tracking-[-0.08em]">
                        No address saved.
                      </h3>

                      <p className="mx-auto mt-3 max-w-[420px] text-sm font-bold text-[var(--retail-muted)]">
                        Add an address in your profile before placing a delivery
                        order.
                      </p>

                      <Link
                        href="/profile"
                        className="premium-button-dark mt-6 inline-flex h-12 items-center px-6 text-xs"
                      >
                        Add address
                      </Link>
                    </div>
                  ) : null}
                </section>
              ) : null}

              <section className="premium-card p-5 md:p-7">
                <p className="premium-eyebrow">Order note</p>

                <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                  Optional instructions.
                </h2>

                <textarea
                  name="notes"
                  rows={4}
                  placeholder="Example: Call when outside, bring tap machine, gate code, etc."
                  className="premium-input-soft mt-6 w-full p-4 text-sm font-bold"
                />
              </section>
            </div>

            <aside className="h-fit border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-6 text-white xl:sticky xl:top-6">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
                Order summary
              </p>

              <h2 className="mt-5 text-[48px] font-black leading-[0.88] tracking-[-0.08em]">
                Confirm order.
              </h2>

              <p className="mt-5 text-sm font-bold leading-snug text-white/60">
                {account?.profile?.displayName || account?.user.firstName
                  ? `Ordering as ${
                      account?.profile?.displayName || account?.user.firstName
                    }.`
                  : "Confirm your customer order."}
              </p>

              <div className="mt-8 space-y-3 border-y border-white/15 py-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-black">
                        {item.product?.name || "Product"}
                      </p>
                      <p className="mt-1 text-xs font-bold text-white/45">
                        Qty {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm font-black">
                      {formatMoney(item.lineTotalCents)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Subtotal</p>
                  <p className="text-sm font-black">
                    {formatMoney(subtotalCents)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Delivery</p>
                  <p className="text-sm font-black">
                    {deliveryFeeCents === 0
                      ? "Calculated by store"
                      : formatMoney(deliveryFeeCents)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Payment</p>
                  <p className="text-right text-sm font-black">
                    {paymentMethod.replaceAll("_", " ")}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-white/60">
                    Total
                  </p>
                  <p className="text-[34px] font-black tracking-[-0.07em] text-[var(--retail-gold)]">
                    {formatMoney(totalCents)}
                  </p>
                </div>
              </div>

              {checkout.isError ? (
                <p className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                  Checkout failed. Check your address, cart items and backend
                  payload.
                </p>
              ) : null}

              <button
                type="submit"
                disabled={checkoutDisabled}
                className="premium-button-gold mt-8 flex h-14 w-full items-center justify-center gap-2 text-sm disabled:opacity-40"
              >
                <PackageCheck className="h-5 w-5" />
                {checkout.isPending ? "Placing order..." : "Place order"}
              </button>

              <p className="mt-4 text-xs font-bold leading-snug text-white/45">
                By placing this order, you agree to pay using the selected
                handover payment method.
              </p>
            </aside>
          </form>
        ) : null}
    </CustomerShell>
  );
}
