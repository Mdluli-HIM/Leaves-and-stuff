"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "@/types/cart";
import { formatMoney } from "@/lib/format-money";
import { useRemoveCartItem, useUpdateCartItem } from "@/hooks/use-cart";

function getProductImage(item: CartItem) {
  return (
    item.product?.images?.find((image) => image.isPrimary)?.url ||
    item.product?.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200"
  );
}

export function CartItemCard({ item }: { item: CartItem }) {
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  function decrease() {
    if (item.quantity <= 1) {
      removeItem.mutate(item.id);
      return;
    }

    updateItem.mutate({
      itemId: item.id,
      quantity: item.quantity - 1,
    });
  }

  function increase() {
    updateItem.mutate({
      itemId: item.id,
      quantity: item.quantity + 1,
    });
  }

  return (
    <article className="grid grid-cols-[96px_1fr] gap-4 rounded-[24px] bg-[var(--surface)] p-3 md:grid-cols-[130px_1fr] md:rounded-[30px] md:p-4">
      <Link
        href={item.product ? `/products/${item.product.slug}` : "/shop"}
        className="relative h-28 overflow-hidden rounded-[20px] bg-white md:h-36"
      >
        <Image
          src={getProductImage(item)}
          alt={item.product?.name || "Cart product"}
          fill
          sizes="130px"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-col justify-between py-1">
        <div>
          <h3 className="line-clamp-1 text-lg font-black leading-none tracking-[-0.05em] text-[var(--text-main)] md:text-2xl">
            {item.product?.name || "Product"}
          </h3>

          <p className="mt-1 text-xs font-black uppercase text-[var(--olive-dark)]">
            {item.product?.strainType || item.product?.productType || "Premium"}
          </p>

          <p className="mt-2 text-sm font-black text-[var(--text-main)] md:text-base">
            {formatMoney(item.unitPriceCents)}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center rounded-full bg-[var(--app-bg-soft)] p-1">
            <button
              onClick={decrease}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--text-main)]"
            >
              <Minus className="h-4 w-4" />
            </button>

            <span className="w-9 text-center text-sm font-black">
              {item.quantity}
            </span>

            <button
              onClick={increase}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--text-main)]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => removeItem.mutate(item.id)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
