"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { Product } from "@/types/product";
import { formatMoney } from "@/lib/format-money";
import { cn } from "@/lib/cn";
import { useAuthStore } from "@/store/auth-store";
import { useAddToCart } from "@/hooks/use-cart";

function getProductImage(product: Product) {
  return (
    product.images?.find((image) => image.isPrimary)?.url ||
    product.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200"
  );
}

function getAvailabilityLabel(availability: Product["availability"]) {
  if (availability === "IN_STOCK") return "In stock";
  if (availability === "LOW_STOCK") return "Low stock";
  if (availability === "SOLD_OUT") return "Sold out";
  return "Coming soon";
}

export function ProductDetailView({ product }: { product: Product }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const addToCart = useAddToCart();

  const productImage = getProductImage(product);
  const isSoldOut = product.availability === "SOLD_OUT";
  const totalCents = product.priceCents * quantity;

  function decreaseQuantity() {
    setQuantity((current) => Math.max(current - 1, 1));
  }

  function increaseQuantity() {
    setQuantity((current) => current + 1);
  }

  function handleAddToCart() {
    if (isSoldOut || addToCart.isPending) return;

    if (!isAuthenticated) {
      router.push(
        `/login?redirect=${encodeURIComponent(`/products/${product.slug}`)}`,
      );
      return;
    }

    addToCart.mutate({
      productId: product.id,
      quantity,
    });
  }

  return (
    <div className="w-full px-5 pt-6 md:px-8 md:pt-28 lg:px-12 xl:px-16 2xl:px-20">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
        <section className="relative">
          <div className="mb-5 flex items-center justify-between">
            <Link
              href="/shop"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--text-main)] shadow-sm"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>

            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--danger)] shadow-sm">
              <Heart className="h-5 w-5 fill-current" />
            </button>
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-[34px] bg-white shadow-sm md:min-h-[620px]">
            <Image
              src={productImage}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </section>

        <section className="pb-32 md:pb-8">
          <div className="rounded-[34px] bg-[var(--surface)] p-6 md:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
                  {product.category?.name || product.productType}
                </p>

                <h1 className="mt-2 text-[44px] font-black leading-[0.9] tracking-[-0.07em] text-[var(--text-main)] md:text-[72px]">
                  {product.name}
                </h1>
              </div>

              <div className="shrink-0 rounded-full bg-[var(--yellow)] px-4 py-3 text-sm font-black text-[var(--text-main)] md:text-base">
                {formatMoney(product.priceCents)}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-[22px] border border-black/10 bg-[var(--app-bg-soft)]">
              <div className="border-r border-black/10 p-4">
                <p className="text-xs font-black uppercase text-[var(--olive-dark)]">
                  Type
                </p>
                <p className="mt-1 text-base font-black">
                  {product.strainType || product.productType}
                </p>
              </div>

              <div className="p-4">
                <p className="text-xs font-black uppercase text-[var(--olive-dark)]">
                  Status
                </p>
                <p className="mt-1 text-base font-black">
                  {getAvailabilityLabel(product.availability)}
                </p>
              </div>

              <div className="border-r border-t border-black/10 p-4">
                <p className="text-xs font-black uppercase text-[var(--olive-dark)]">
                  Size
                </p>
                <p className="mt-1 text-base font-black">
                  {product.sizeLabel || "Standard"}
                </p>
              </div>

              <div className="border-t border-black/10 p-4">
                <p className="text-xs font-black uppercase text-[var(--olive-dark)]">
                  Strength
                </p>
                <p className="mt-1 text-base font-black">
                  {product.strengthLabel || "Premium"}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <h2 className="text-lg font-black tracking-[-0.04em]">
                Description
              </h2>

              <p className="mt-3 text-sm font-bold leading-relaxed text-[var(--text-muted)] md:text-base">
                {product.description ||
                  product.shortDescription ||
                  "A premium product selected for quality, freshness, and a smooth shopping experience."}
              </p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[22px] bg-[var(--app-bg-soft)] p-5">
                <Truck className="h-6 w-6 text-[var(--olive-dark)]" />
                <h3 className="mt-3 text-lg font-black tracking-[-0.04em]">
                  Delivery
                </h3>
                <p className="mt-1 text-sm font-bold text-[var(--text-muted)]">
                  {product.isDeliveryAllowed
                    ? "Available with tap-on-delivery payment."
                    : "Not available for delivery."}
                </p>
              </div>

              <div className="rounded-[22px] bg-[var(--app-bg-soft)] p-5">
                <ShoppingBag className="h-6 w-6 text-[var(--olive-dark)]" />
                <h3 className="mt-3 text-lg font-black tracking-[-0.04em]">
                  Pickup
                </h3>
                <p className="mt-1 text-sm font-bold text-[var(--text-muted)]">
                  {product.isPickupAllowed
                    ? "Available for store pickup."
                    : "Pickup is not available."}
                </p>
              </div>
            </div>

            <div className="mt-8 hidden items-center gap-4 md:flex">
              <div className="flex items-center rounded-full bg-[var(--app-bg-soft)] p-2">
                <button
                  onClick={decreaseQuantity}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white"
                >
                  <Minus className="h-5 w-5" />
                </button>

                <span className="w-12 text-center text-lg font-black">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isSoldOut || addToCart.isPending}
                className={cn(
                  "flex h-14 flex-1 items-center justify-center rounded-full text-base font-black transition",
                  isSoldOut
                    ? "bg-black/10 text-black/40"
                    : "bg-[var(--yellow)] text-[var(--text-main)] hover:scale-[1.01]",
                )}
              >
                {isSoldOut
                  ? "Sold out"
                  : addToCart.isPending
                    ? "Adding..."
                    : `Add to cart • ${formatMoney(totalCents)}`}
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 px-4 pb-24 md:hidden">
        <div className="mx-auto flex max-w-[430px] items-center gap-3 rounded-[28px] bg-[#263020] p-3 shadow-2xl">
          <div className="flex items-center rounded-full bg-white/10 p-1">
            <button
              onClick={decreaseQuantity}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
            >
              <Minus className="h-4 w-4" />
            </button>

            <span className="w-10 text-center text-sm font-black text-white">
              {quantity}
            </span>

            <button
              onClick={increaseQuantity}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isSoldOut || addToCart.isPending}
            className={cn(
              "flex h-12 flex-1 items-center justify-center rounded-full text-sm font-black",
              isSoldOut
                ? "bg-white/10 text-white/40"
                : "bg-[var(--yellow)] text-[var(--text-main)]",
            )}
          >
            {isSoldOut
              ? "Sold out"
              : addToCart.isPending
                ? "Adding..."
                : `Add • ${formatMoney(totalCents)}`}
          </button>
        </div>
      </div>
    </div>
  );
}
