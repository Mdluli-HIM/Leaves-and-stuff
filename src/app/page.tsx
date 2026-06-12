"use client";

import Link from "next/link";
import { Search, ShoppingBag, Truck } from "lucide-react";
import { CustomerShell } from "@/components/customer/customer-shell";
import { ProductCard } from "@/components/product/product-card";
import { useProducts } from "@/hooks/use-products";

const categories = [
  "Flower",
  "Edibles",
  "Oils",
  "CBD",
  "Pre-rolls",
  "Accessories",
  "Sleep",
  "Relax",
];

export default function HomePage() {
  const { data: products = [], isLoading } = useProducts();

  const featuredProducts = products.slice(0, 8);

  return (
    <CustomerShell>
      <section className="mb-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--retail-gold)]">
            Tap on delivery
          </p>

          <h2 className="mt-3 max-w-[760px] text-[54px] font-black leading-[0.84] tracking-[-0.09em] md:text-[80px] lg:text-[96px]">
            Premium cannabis, delivered clean.
          </h2>

          <p className="mt-4 max-w-[560px] text-[13px] font-bold leading-snug text-[var(--retail-muted)]">
            Search available stock, checkout quickly, and pay by tap machine on
            delivery.
          </p>
        </div>

        <div className="frameless-search-wrap flex h-14 items-center gap-4 bg-transparent">
          <Search className="h-5 w-5 shrink-0 text-[var(--retail-muted)]" />

          <input
            placeholder="Search flower, edibles, oils..."
            className="frameless-search-input h-full w-full text-[16px] font-bold text-[var(--retail-black)] placeholder:text-[var(--retail-muted)]"
          />
        </div>
      </section>

      <section className="mb-10 grid gap-5 lg:grid-cols-[1.45fr_0.85fr]">
        <article className="min-h-[380px] border border-[var(--retail-black)] bg-[var(--retail-charcoal)] p-7 text-white md:p-10">
          <div className="flex h-full flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--retail-gold)]">
                60-minute delivery
              </p>

              <h3 className="mt-5 max-w-[640px] text-[48px] font-black leading-[0.88] tracking-[-0.08em] md:text-[72px]">
                Premium medical cannabis. Clear information. Responsible checkout.
              </h3>
            </div>

            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[440px] text-base font-bold leading-snug text-white/65">
                No online gateway needed. The driver brings the card machine
                and confirms the payment on delivery.
              </p>

              <div className="flex h-32 w-32 items-center justify-center border border-white/15 text-[var(--retail-gold)]">
                <Truck className="h-14 w-14" />
              </div>
            </div>
          </div>
        </article>

        <article className="min-h-[380px] border border-[var(--retail-line)] bg-white p-7 md:p-10">
          <div className="flex h-full flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--retail-muted)]">
                Payment made simple
              </p>

              <h3 className="mt-5 text-[42px] font-black leading-[0.88] tracking-[-0.08em] md:text-[58px]">
                Built for premium cannabis shopping.
              </h3>

              <p className="mt-5 max-w-[420px] text-base font-bold leading-snug text-[var(--retail-muted)]">
                Save your address, checkout faster, track orders, and manage
                pickup or delivery from your account.
              </p>
            </div>

            <Link
              href="/shop"
              className="flex h-16 items-center justify-between bg-[var(--retail-gold)] px-5 text-[15px] font-black uppercase tracking-[0.08em] text-white transition hover:bg-[var(--retail-black)]"
            >
              Shop now
              <ShoppingBag className="h-5 w-5" />
            </Link>
          </div>
        </article>
      </section>

      <section className="mb-10 border-y border-[var(--retail-line)] py-4">
        <div className="app-scrollbar flex gap-8 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              className="shrink-0 text-[13px] font-black uppercase tracking-[0.13em] text-[var(--retail-muted)] transition hover:text-[var(--retail-gold)]"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--retail-gold)]">
              Available products
            </p>

            <h2 className="mt-2 text-[34px] font-black leading-none tracking-[-0.07em] md:text-[48px]">
              Popular right now
            </h2>
          </div>

          <Link
            href="/shop"
            className="text-[12px] font-black uppercase tracking-[0.12em] text-[var(--retail-black)] transition hover:text-[var(--retail-gold)]"
          >
            View all
          </Link>
        </div>

        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[420px] animate-pulse border border-[var(--retail-line)] bg-white"
              />
            ))}
          </div>
        ) : null}

        {!isLoading && featuredProducts.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}

        {!isLoading && featuredProducts.length === 0 ? (
          <div className="border border-[var(--retail-line)] bg-white px-6 py-16 text-center">
            <h3 className="text-[40px] font-black leading-none tracking-[-0.08em]">
              No products available.
            </h3>
            <p className="mx-auto mt-3 max-w-[420px] text-sm font-bold text-[var(--retail-muted)]">
              Products will appear here once they are active and available.
            </p>
          </div>
        ) : null}
      </section>
    </CustomerShell>
  );
}
