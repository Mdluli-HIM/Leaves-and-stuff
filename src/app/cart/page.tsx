"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  useCart,
  useClearCart,
  useRemoveCartItem,
  useUpdateCartItem,
} from "@/hooks/use-cart";
import { CustomerShell } from "@/components/customer/customer-shell";
import { formatMoney } from "@/lib/format-money";
import { useAuthStore } from "@/store/auth-store";

function getCartItemImage(item: {
  product?: {
    images?: {
      url: string;
      isPrimary?: boolean;
    }[];
  };
}) {
  return (
    item.product?.images?.find((image) => image.isPrimary)?.url ||
    item.product?.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200"
  );
}

export default function CartPage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const { data: cart, isLoading } = useCart();
  const updateCartItem = useUpdateCartItem();
  const removeCartItem = useRemoveCartItem();
  const clearCart = useClearCart();

  const items = cart?.items ?? [];
  const subtotalCents = cart?.subtotalCents ?? 0;
  const totalItems = cart?.totalItems ?? 0;

  async function handleIncrease(itemId: string, quantity: number) {
    await updateCartItem.mutateAsync({
      itemId,
      quantity: quantity + 1,
    });
  }

  async function handleDecrease(itemId: string, quantity: number) {
    if (quantity <= 1) {
      await removeCartItem.mutateAsync(itemId);
      return;
    }

    await updateCartItem.mutateAsync({
      itemId,
      quantity: quantity - 1,
    });
  }

  if (!isAuthenticated) {
    return (
      <CustomerShell>
        <section className="mx-auto max-w-[620px] border border-[var(--retail-line)] bg-white px-6 py-16 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

            <h1 className="mt-6 text-[54px] font-black leading-[0.86] tracking-[-0.09em]">
              Login to view your cart.
            </h1>

            <p className="mx-auto mt-5 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
              Your cart is connected to your customer account so your items can
              stay saved when you return.
            </p>

            <Link
              href="/login?redirect=/cart"
              className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
            >
              Login
            </Link>
        </section>
      </CustomerShell>
    );
  }

  return (
    <CustomerShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-6">
          <Link
            href="/shop"
            className="mb-8 inline-flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] transition hover:text-[var(--retail-gold)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue shopping
          </Link>

          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="premium-eyebrow">Checkout basket</p>

              <h1 className="mt-3 text-[58px] font-black leading-[0.84] tracking-[-0.09em] md:text-[96px]">
                Your cart.
              </h1>

              <p className="mt-5 max-w-[620px] text-base font-bold leading-snug text-[var(--retail-muted)]">
                Review your products before checkout. Your driver will bring the
                tap machine when your order arrives.
              </p>
            </div>

            <div className="border border-[var(--retail-line)] bg-white p-5 text-right">
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                Total items
              </p>
              <p className="mt-2 text-[42px] font-black leading-none tracking-[-0.08em]">
                {totalItems}
              </p>
            </div>
          </div>
        </header>

        {isLoading ? (
          <section className="grid gap-5 lg:grid-cols-[1fr_420px]">
            <div className="h-[520px] animate-pulse border border-[var(--retail-line)] bg-white" />
            <div className="h-[360px] animate-pulse border border-[var(--retail-line)] bg-white" />
          </section>
        ) : null}

        {!isLoading && items.length === 0 ? (
          <section className="border border-[var(--retail-line)] bg-white px-6 py-20 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

            <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
              Your cart is empty.
            </h2>

            <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
              Add available products from the shop to start your order.
            </p>

            <Link
              href="/shop"
              className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
            >
              Shop products
            </Link>
          </section>
        ) : null}

        {!isLoading && items.length > 0 ? (
          <section className="grid gap-6 lg:grid-cols-[1fr_420px]">
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-5 border border-[var(--retail-line)] bg-white p-4 transition hover:border-[var(--retail-black)] md:grid-cols-[180px_1fr]"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#efeeeb]">
                    <Image
                      src={getCartItemImage(item)}
                      alt={item.product?.name || "Cart item"}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col justify-between gap-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--retail-gold)]">
                          {item.product?.productType || "Product"}
                        </p>

                        <h2 className="mt-2 text-[30px] font-black leading-[0.9] tracking-[-0.07em]">
                          {item.product?.name || "Product"}
                        </h2>

                        <p className="mt-3 max-w-[520px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                          {item.product?.shortDescription ||
                            "Premium store product."}
                        </p>
                      </div>

                      <p className="text-xl font-black text-[var(--retail-gold)]">
                        {formatMoney(item.lineTotalCents)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--retail-line)] pt-4">
                      <div className="flex items-center border border-[var(--retail-line)]">
                        <button
                          type="button"
                          onClick={() => handleDecrease(item.id, item.quantity)}
                          className="flex h-11 w-11 items-center justify-center bg-white transition hover:bg-[var(--retail-black)] hover:text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>

                        <div className="flex h-11 min-w-12 items-center justify-center border-x border-[var(--retail-line)] px-4 text-sm font-black">
                          {item.quantity}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleIncrease(item.id, item.quantity)}
                          className="flex h-11 w-11 items-center justify-center bg-white transition hover:bg-[var(--retail-black)] hover:text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeCartItem.mutate(item.id)}
                        className="flex h-11 items-center gap-2 border border-[var(--retail-line)] bg-white px-4 text-[12px] font-black uppercase tracking-[0.12em] text-[var(--retail-muted)] transition hover:border-red-700 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit border border-[var(--retail-black)] bg-[var(--retail-charcoal)] p-6 text-white lg:sticky lg:top-6">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
                Order summary
              </p>

              <h2 className="mt-5 text-[48px] font-black leading-[0.88] tracking-[-0.08em]">
                Ready to checkout.
              </h2>

              <div className="mt-8 space-y-4 border-y border-white/15 py-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Items</p>
                  <p className="text-sm font-black">{totalItems}</p>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Subtotal</p>
                  <p className="text-sm font-black">
                    {formatMoney(subtotalCents)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Payment</p>
                  <p className="text-sm font-black">Tap on delivery</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-sm font-black uppercase tracking-[0.14em] text-white/60">
                  Total
                </p>
                <p className="text-[34px] font-black tracking-[-0.07em] text-[var(--retail-gold)]">
                  {formatMoney(subtotalCents)}
                </p>
              </div>

              <Link
                href="/checkout"
                className="premium-button-gold mt-8 flex h-14 items-center justify-center text-sm"
              >
                Continue to checkout
              </Link>

              <button
                type="button"
                onClick={() => clearCart.mutate()}
                className="mt-3 flex h-12 w-full items-center justify-center border border-white/15 text-[12px] font-black uppercase tracking-[0.12em] text-white/60 transition hover:border-white hover:text-white"
              >
                Clear cart
              </button>
            </aside>
          </section>
        ) : null}
    </CustomerShell>
  );
}
