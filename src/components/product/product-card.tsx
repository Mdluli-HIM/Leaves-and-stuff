"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types/product";
import { useDemoFavourites } from "@/hooks/use-demo-favourites";
import { getProductReviewSummary } from "@/lib/demo/product-reviews";
import { ProductRating } from "@/components/product/product-rating";
import { api } from "@/lib/api";

type ProductCardProps = {
  product: Product;
};

function formatMoney(cents: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
  }).format(cents / 100);
}

function getFirstImage(product: Product) {
  return (
    product.images?.[0]?.url ||
    "/images/demo/products/flower-1.png"
  );
}

function getImageAlt(product: Product) {
  return product.images?.[0]?.altText || product.name;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { isFavourite, toggleFavourite } = useDemoFavourites();

  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const saved = isFavourite(product.id);
  const reviewSummary = getProductReviewSummary(product.id);

  const imageUrl = getFirstImage(product);
  const imageAlt = getImageAlt(product);

  const categoryLabel =
    product.category?.name || product.productType || "Product";

  const statusLabel =
    product.availability?.replaceAll("_", " ") || "Available";

  const isUnavailable =
    product.availability === "SOLD_OUT" ||
    product.availability === "COMING_SOON" ||
    product.status !== "ACTIVE";

  function openProduct() {
    router.push(`/shop/${product.slug}`);
  }

  async function handleAddToCart() {
    if (isUnavailable || isAdding) return;

    try {
      setIsAdding(true);

      await api.post("/cart/items", {
        productId: product.id,
        quantity: 1,
      });

      setAdded(true);

      window.dispatchEvent(
        new CustomEvent("premium-cart-updated", {
          detail: {
            productId: product.id,
          },
        }),
      );

      setTimeout(() => {
        setAdded(false);
      }, 1200);
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={openProduct}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProduct();
        }
      }}
      className="group cursor-pointer border border-[var(--retail-line)] bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[var(--retail-black)]"
    >
      <div className="relative aspect-[4/4.35] overflow-hidden bg-[#ebe8e2]">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-[1.025]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

        <div className="absolute left-2.5 top-2.5 bg-white px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-[var(--retail-black)]">
          {categoryLabel}
        </div>

        <button
          type="button"
          aria-label={saved ? "Remove from favourites" : "Save product"}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            toggleFavourite(product.id);
          }}
          className={
            saved
              ? "absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center border border-[var(--retail-gold)] bg-[var(--retail-gold)] text-white transition"
              : "absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center border border-[var(--retail-line)] bg-white/90 text-[var(--retail-black)] transition hover:border-[var(--retail-black)]"
          }
        >
          <Heart className="h-3.5 w-3.5" fill={saved ? "currentColor" : "none"} />
        </button>

        <button
          type="button"
          aria-label="Add product to cart"
          disabled={isUnavailable || isAdding}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void handleAddToCart();
          }}
          className={
            added
              ? "absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center bg-[var(--retail-gold)] text-white transition"
              : isUnavailable
                ? "absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center bg-[var(--retail-muted)] text-white opacity-70"
                : "absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center bg-[var(--retail-black)] text-white transition hover:bg-[var(--retail-gold)]"
          }
        >
          {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
        </button>
      </div>

      <div className="border-t border-[var(--retail-line)] p-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="line-clamp-2 text-base font-black leading-[1.02] tracking-[-0.055em] text-[var(--retail-black)] transition group-hover:text-[var(--retail-gold)]">
              {product.name}
            </h3>

            <p className="mt-1 text-[9px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
              {product.strainType || product.productType}
            </p>
          </div>

          <p className="shrink-0 text-xs font-black text-[var(--retail-gold)]">
            {formatMoney(product.priceCents)}
          </p>
        </div>

        <div className="mt-2.5">
          <ProductRating
            rating={reviewSummary.rating}
            reviewCount={reviewSummary.reviewCount}
            compact
          />
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[var(--retail-line)] pt-3">
          <p className="text-[9px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
            {statusLabel}
          </p>

          <p className="text-[9px] font-black uppercase tracking-[0.14em] text-[var(--retail-black)]">
            {product.sizeLabel || "View"}
          </p>
        </div>
      </div>
    </article>
  );
}
