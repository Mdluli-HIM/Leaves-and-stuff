"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useProducts } from "@/hooks/use-products";

function formatMoney(cents: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
  }).format(cents / 100);
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const { data: products = [], isLoading } = useProducts();

  const product = useMemo(() => {
    return products.find((item) => item.slug === slug);
  }, [products, slug]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const activeImage =
    product?.images?.[activeImageIndex]?.url ||
    product?.images?.[0]?.url ||
    "/images/demo/products/flower-1.png";

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter((item) => item.id !== product.id)
      .filter(
        (item) =>
          item.category?.slug === product.category?.slug ||
          item.productType === product.productType,
      )
      .slice(0, 4);
  }, [products, product]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#f4f3ef] px-6 py-10">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--retail-gold)]">
          Loading product
        </p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#f4f3ef] px-6 py-10 text-[var(--retail-black)]">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </Link>

          <section className="mt-10 border border-[var(--retail-line)] bg-white p-10">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--retail-gold)]">
              Product not found
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-[-0.08em]">
              This item does not exist.
            </h1>
          </section>
        </div>
      </main>
    );
  }

  const isUnavailable =
    product.availability === "SOLD_OUT" ||
    product.availability === "COMING_SOON" ||
    product.status !== "ACTIVE";

  return (
    <main className="min-h-screen bg-[#f4f3ef] text-[var(--retail-black)]">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="flex items-center justify-between border-b border-[var(--retail-line)] pb-6">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--retail-gold)]">
              Mpumalanga, South Africa
            </p>
            <Link href="/" className="text-2xl font-black tracking-[-0.08em]">
              Leaves N Stuff Medical
            </Link>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className="text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-gold)]"
            >
              Shop
            </Link>
            <Link
              href="/orders"
              className="text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
            >
              Orders
            </Link>
            <Link
              href="/profile"
              className="text-xs font-black uppercase tracking-[0.12em] text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
            >
              Profile
            </Link>
          </nav>
        </header>

        <div className="mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] hover:text-[var(--retail-black)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </Link>
        </div>

        <section className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border border-[var(--retail-line)] bg-white p-4">
            <div className="relative aspect-[4/4.4] overflow-hidden bg-[#ebe8e2]">
              <Image
                src={activeImage}
                alt={
                  product.images?.[activeImageIndex]?.altText || product.name
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {product.images && product.images.length > 1 ? (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={
                      index === activeImageIndex
                        ? "relative aspect-square border border-[var(--retail-black)] bg-white"
                        : "relative aspect-square border border-[var(--retail-line)] bg-white"
                    }
                  >
                    <Image
                      src={image.url}
                      alt={image.altText || product.name}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="border border-[var(--retail-line)] bg-white p-6 lg:p-10">
            <div className="flex flex-wrap gap-2">
              <span className="bg-[var(--retail-black)] px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-white">
                {product.category?.name || product.productType}
              </span>

              <span className="border border-[var(--retail-line)] px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                {product.availability?.replaceAll("_", " ")}
              </span>
            </div>

            <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[0.9] tracking-[-0.09em] md:text-7xl">
              {product.name}
            </h1>

            <p className="mt-5 max-w-2xl text-base font-bold leading-relaxed text-[var(--retail-muted)]">
              {product.shortDescription || product.description}
            </p>

            <div className="mt-8 flex items-end gap-4">
              <p className="text-5xl font-black tracking-[-0.08em] text-[var(--retail-gold)]">
                {formatMoney(product.priceCents)}
              </p>

              {product.compareAtPriceCents ? (
                <p className="pb-2 text-xl font-black tracking-[-0.05em] text-[var(--retail-muted)] line-through">
                  {formatMoney(product.compareAtPriceCents)}
                </p>
              ) : null}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                ["TYPE", product.productType],
                ["SIZE", product.sizeLabel],
                ["STRENGTH", product.strengthLabel],
                ["PROFILE", product.strainType],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border border-[var(--retail-line)] bg-[#f7f6f2] p-4"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--retail-muted)]">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-black">{value || "N/A"}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-y border-[var(--retail-line)] py-6">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                Quantity
              </p>

              <div className="mt-3 flex w-fit items-center border border-[var(--retail-line)] bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  className="grid h-12 w-12 place-items-center border-r border-[var(--retail-line)]"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <span className="grid h-12 w-16 place-items-center text-sm font-black">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="grid h-12 w-12 place-items-center border-l border-[var(--retail-line)]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              disabled={isUnavailable}
              className={
                isUnavailable
                  ? "mt-8 flex h-14 w-full items-center justify-center gap-3 bg-[var(--retail-muted)] px-6 text-sm font-black uppercase tracking-[0.12em] text-white opacity-60"
                  : "mt-8 flex h-14 w-full items-center justify-center gap-3 bg-[var(--retail-black)] px-6 text-sm font-black uppercase tracking-[0.12em] text-white hover:bg-[var(--retail-gold)]"
              }
            >
              <ShoppingBag className="h-4 w-4" />
              {isUnavailable ? "Unavailable" : "Add to cart"}
            </button>

            <div className="mt-8 grid gap-3">
              {[
                "Tap-on-delivery payment available.",
                "Pickup and local delivery supported.",
                "Product details are provided to help you choose responsibly.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-bold text-[var(--retail-muted)]"
                >
                  <Check className="h-4 w-4 text-[var(--retail-gold)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="border border-[var(--retail-line)] bg-white p-6 lg:col-span-2">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[var(--retail-gold)]">
              Product description
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.08em]">
              Details
            </h2>
            <p className="mt-4 max-w-3xl text-sm font-bold leading-relaxed text-[var(--retail-muted)]">
              {product.description}
            </p>
          </div>

          <div className="border border-[var(--retail-line)] bg-[var(--retail-black)] p-6 text-white">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[var(--retail-gold)]">
              Store fulfilment
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.08em]">
              Fast local checkout.
            </h2>
            <p className="mt-4 text-sm font-bold leading-relaxed text-white/65">
              Save your address, place your order, and track every step from
              checkout to handover.
            </p>
          </div>
        </section>

        {relatedProducts.length > 0 ? (
          <section className="mt-12">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[var(--retail-gold)]">
                  Related products
                </p>
                <h2 className="mt-2 text-4xl font-black tracking-[-0.08em]">
                  Similar items
                </h2>
              </div>

              <Link
                href="/shop"
                className="text-xs font-black uppercase tracking-[0.14em]"
              >
                View all
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/shop/${item.slug}`}
                  className="group border border-[var(--retail-line)] bg-white p-3"
                >
                  <div className="relative aspect-square bg-[#ebe8e2]">
                    <Image
                      src={
                        item.images?.[0]?.url ||
                        "/images/demo/products/flower-1.png"
                      }
                      alt={item.images?.[0]?.altText || item.name}
                      fill
                      sizes="25vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-gold)]">
                      {item.category?.name || item.productType}
                    </p>
                    <h3 className="mt-2 text-lg font-black tracking-[-0.06em]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm font-black text-[var(--retail-muted)]">
                      {formatMoney(item.priceCents)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
