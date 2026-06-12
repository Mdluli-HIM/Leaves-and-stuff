"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  ImageIcon,
  Save,
  ShoppingBag,
  Sparkles,
  Tag,
} from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { useProducts } from "@/hooks/use-products";
import { useCategories } from "@/hooks/use-categories";
import { useUpdateAdminProduct } from "@/hooks/use-admin-product-actions";
import { Product } from "@/types/product";
import { formatMoney } from "@/lib/format-money";
import { PremiumSelect } from "@/components/ui/premium-select";

function centsToRand(value: number | null | undefined) {
  if (!value) return "";
  return String(Math.round(value / 100));
}

function randToCents(value: FormDataEntryValue | null) {
  const amount = Number(value || 0);
  return Math.round(amount * 100);
}

function getProductImage(product: Product) {
  return (
    product.images?.find((image) => image.isPrimary)?.url ||
    product.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200"
  );
}

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export default function AdminProductManagePage() {
  const params = useParams<{ id: string }>();
  const productId = params.id;

  const { data: products = [], isLoading } = useProducts();
  const { data: categories = [] } = useCategories();
  const updateProduct = useUpdateAdminProduct();

  const product = products.find((item) => item.id === productId);

  const [imageUrlsText, setImageUrlsText] = useState("");

  const initialImageText = useMemo(() => {
    if (!product?.images?.length) return "";
    return product.images.map((image) => image.url).join("\n");
  }, [product]);

  function getImageTextValue() {
    return imageUrlsText || initialImageText;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!product) return;

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const slugValue = String(formData.get("slug") || "").trim();

    const imageUrls = getImageTextValue()
      .split("\n")
      .map((url) => url.trim())
      .filter(Boolean);

    await updateProduct.mutateAsync({
      productId: product.id,
      categoryId: String(formData.get("categoryId") || product.categoryId),
      name,
      slug: slugValue || makeSlug(name),
      sku: String(formData.get("sku") || "").trim(),
      description: String(formData.get("description") || "").trim(),
      shortDescription: String(formData.get("shortDescription") || "").trim(),
      productType: String(formData.get("productType")) as
        | "FLOWER"
        | "EDIBLE"
        | "OIL"
        | "ACCESSORY"
        | "OTHER",
      status: String(formData.get("status")) as "DRAFT" | "ACTIVE" | "ARCHIVED",
      availability: String(formData.get("availability")) as
        | "IN_STOCK"
        | "LOW_STOCK"
        | "COMING_SOON"
        | "SOLD_OUT",
      priceCents: randToCents(formData.get("price")),
      compareAtPriceCents: formData.get("compareAtPrice")
        ? randToCents(formData.get("compareAtPrice"))
        : null,
      strainType: String(formData.get("strainType") || "").trim(),
      strengthLabel: String(formData.get("strengthLabel") || "").trim(),
      sizeLabel: String(formData.get("sizeLabel") || "").trim(),
      brand: String(formData.get("brand") || "").trim(),
      tags: String(formData.get("tags") || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      isFeatured: formData.get("isFeatured") === "on",
      isAgeRestricted: formData.get("isAgeRestricted") === "on",
      isDeliveryAllowed: formData.get("isDeliveryAllowed") === "on",
      isPickupAllowed: formData.get("isPickupAllowed") === "on",
      sortOrder: Number(formData.get("sortOrder") || 0),
      images: imageUrls.map((url, index) => ({
        url,
        altText: name,
        sortOrder: index,
        isPrimary: index === 0,
      })),
    });
  }

  return (
    <AdminShell>
      <header className="mb-10 border-b border-[var(--retail-line)] pb-8">
        <Link
          href="/admin/products"
          className="mb-8 inline-flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)] transition hover:text-[var(--retail-gold)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Link>

        <p className="premium-eyebrow">Product management</p>

        <h1 className="mt-3 text-[52px] font-black leading-[0.84] tracking-[-0.09em] text-[var(--retail-black)] md:text-[88px]">
          {product?.name || "Product"}
        </h1>

        <p className="mt-5 max-w-[760px] text-base font-bold leading-snug text-[var(--retail-muted)]">
          Edit product information, pricing, catalogue visibility, availability
          and product imagery.
        </p>
      </header>

      {isLoading ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
          <div className="h-[720px] animate-pulse border border-[var(--retail-line)] bg-white" />
          <div className="h-[520px] animate-pulse border border-[var(--retail-line)] bg-white" />
        </div>
      ) : null}

      {!isLoading && !product ? (
        <section className="premium-card px-6 py-20 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[var(--retail-gold)]" />

          <h2 className="mt-6 text-[52px] font-black leading-[0.86] tracking-[-0.09em]">
            Product not found.
          </h2>

          <p className="mx-auto mt-4 max-w-[420px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
            This product may have been deleted or the product list has not
            refreshed.
          </p>

          <Link
            href="/admin/products"
            className="premium-button-dark mt-8 inline-flex h-14 items-center px-8 text-sm"
          >
            View products
          </Link>
        </section>
      ) : null}

      {product ? (
        <form
          onSubmit={handleSubmit}
          className="grid gap-6 xl:grid-cols-[1fr_420px]"
        >
          <div className="space-y-6">
            <section className="premium-card p-5 md:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                  <ShoppingBag className="h-6 w-6 text-[var(--retail-gold)]" />
                </div>

                <div>
                  <p className="premium-eyebrow">Core details</p>

                  <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                    Product identity.
                  </h2>

                  <p className="mt-4 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                    Control how the product appears in the public catalogue.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <label className="md:col-span-2">
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Product name
                  </span>

                  <input
                    name="name"
                    defaultValue={product.name}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                    required
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Slug
                  </span>

                  <input
                    name="slug"
                    defaultValue={product.slug}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                    required
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    SKU
                  </span>

                  <input
                    name="sku"
                    defaultValue={product.sku || ""}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Category
                  </span>

                  <PremiumSelect
                    name="categoryId"
                    defaultValue={product.categoryId}
                    options={categories.map((category) => ({
                      label: category.name,
                      value: category.id,
                    }))}
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Product type
                  </span>

                  <PremiumSelect
                    name="productType"
                    defaultValue={product.productType}
                    options={[
                      { label: "Flower", value: "FLOWER" },
                      { label: "Edible", value: "EDIBLE" },
                      { label: "Oil", value: "OIL" },
                      { label: "Accessory", value: "ACCESSORY" },
                      { label: "Other", value: "OTHER" },
                    ]}
                  />
                </label>

                <label className="md:col-span-2">
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Short description
                  </span>

                  <input
                    name="shortDescription"
                    defaultValue={product.shortDescription || ""}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                  />
                </label>

                <label className="md:col-span-2">
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Full description
                  </span>

                  <textarea
                    name="description"
                    defaultValue={product.description || ""}
                    rows={5}
                    className="premium-input-soft w-full p-4 text-sm font-bold"
                  />
                </label>
              </div>
            </section>

            <section className="premium-card p-5 md:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                  <Tag className="h-6 w-6 text-[var(--retail-gold)]" />
                </div>

                <div>
                  <p className="premium-eyebrow">Pricing and visibility</p>

                  <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                    Sales settings.
                  </h2>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Price R
                  </span>

                  <input
                    name="price"
                    type="number"
                    min="0"
                    defaultValue={centsToRand(product.priceCents)}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                    required
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Compare price R
                  </span>

                  <input
                    name="compareAtPrice"
                    type="number"
                    min="0"
                    defaultValue={centsToRand(product.compareAtPriceCents)}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Status
                  </span>

                  <PremiumSelect
                    name="status"
                    defaultValue={product.status}
                    options={[
                      { label: "Draft", value: "DRAFT" },
                      { label: "Active", value: "ACTIVE" },
                      { label: "Archived", value: "ARCHIVED" },
                    ]}
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Availability
                  </span>

                  <PremiumSelect
                    name="availability"
                    defaultValue={product.availability}
                    options={[
                      { label: "In stock", value: "IN_STOCK" },
                      { label: "Low stock", value: "LOW_STOCK" },
                      { label: "Coming soon", value: "COMING_SOON" },
                      { label: "Sold out", value: "SOLD_OUT" },
                    ]}
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Sort order
                  </span>

                  <input
                    name="sortOrder"
                    type="number"
                    defaultValue={product.sortOrder}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                  />
                </label>

                <label>
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--retail-muted)]">
                    Tags comma separated
                  </span>

                  <input
                    name="tags"
                    defaultValue={product.tags?.join(", ") || ""}
                    className="premium-input-soft h-12 w-full px-4 text-sm font-bold"
                  />
                </label>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {[
                  ["isFeatured", "Featured product", product.isFeatured],
                  [
                    "isAgeRestricted",
                    "Age restricted",
                    product.isAgeRestricted,
                  ],
                  [
                    "isDeliveryAllowed",
                    "Delivery allowed",
                    product.isDeliveryAllowed,
                  ],
                  [
                    "isPickupAllowed",
                    "Pickup allowed",
                    product.isPickupAllowed,
                  ],
                ].map(([name, label, checked]) => (
                  <label
                    key={String(name)}
                    className="flex items-center justify-between gap-4 border border-[var(--retail-line)] p-4"
                  >
                    <span className="text-sm font-black">{label}</span>

                    <input
                      name={String(name)}
                      type="checkbox"
                      defaultChecked={Boolean(checked)}
                      className="h-5 w-5 accent-[var(--retail-gold)]"
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="premium-card p-5 md:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                  <Sparkles className="h-6 w-6 text-[var(--retail-gold)]" />
                </div>

                <div>
                  <p className="premium-eyebrow">Product attributes</p>

                  <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                    Product detail labels.
                  </h2>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <input
                  name="strainType"
                  defaultValue={product.strainType || ""}
                  placeholder="Strain type e.g. Indica"
                  className="premium-input-soft h-12 px-4 text-sm font-bold"
                />

                <input
                  name="strengthLabel"
                  defaultValue={product.strengthLabel || ""}
                  placeholder="Strength label e.g. Strong"
                  className="premium-input-soft h-12 px-4 text-sm font-bold"
                />

                <input
                  name="sizeLabel"
                  defaultValue={product.sizeLabel || ""}
                  placeholder="Size e.g. 3.5g"
                  className="premium-input-soft h-12 px-4 text-sm font-bold"
                />

                <input
                  name="brand"
                  defaultValue={product.brand || ""}
                  placeholder="Brand"
                  className="premium-input-soft h-12 px-4 text-sm font-bold"
                />
              </div>
            </section>

            <section className="premium-card p-5 md:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--retail-line)] bg-[#efeeeb]">
                  <ImageIcon className="h-6 w-6 text-[var(--retail-gold)]" />
                </div>

                <div>
                  <p className="premium-eyebrow">Product images</p>

                  <h2 className="mt-3 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                    Image URLs.
                  </h2>

                  <p className="mt-4 max-w-[620px] text-sm font-bold leading-snug text-[var(--retail-muted)]">
                    Add one image URL per line. The first image becomes the
                    primary product image.
                  </p>
                </div>
              </div>

              <textarea
                value={getImageTextValue()}
                onChange={(event) => setImageUrlsText(event.target.value)}
                rows={6}
                className="premium-input-soft mt-8 w-full p-4 text-sm font-bold"
                placeholder="https://example.com/product-image.jpg"
              />
            </section>
          </div>

          <aside className="space-y-6 xl:sticky xl:top-6 xl:h-fit">
            <section className="border border-[var(--retail-charcoal)] bg-[var(--retail-charcoal)] p-6 text-white">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-white/5">
                <Image
                  src={getProductImage(product)}
                  alt={product.name}
                  fill
                  sizes="420px"
                  className="object-cover"
                />
              </div>

              <p className="mt-8 text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
                Product preview
              </p>

              <h2 className="mt-5 text-[42px] font-black leading-[0.88] tracking-[-0.08em]">
                {product.name}
              </h2>

              <div className="mt-6 border-y border-white/15 py-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Price</p>
                  <p className="text-sm font-black text-[var(--retail-gold)]">
                    {formatMoney(product.priceCents)}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">Status</p>
                  <p className="text-right text-sm font-black">
                    {product.status}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="text-sm font-bold text-white/60">
                    Availability
                  </p>
                  <p className="text-right text-sm font-black">
                    {product.availability.replaceAll("_", " ")}
                  </p>
                </div>
              </div>

              <button
                disabled={updateProduct.isPending}
                className="premium-button-gold mt-6 flex h-14 w-full items-center justify-center gap-2 text-sm disabled:opacity-50"
              >
                <Save className="h-5 w-5" />
                {updateProduct.isPending ? "Saving..." : "Save product"}
              </button>

              <Link
                href={`/shop/${product.slug}`}
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 border border-white/15 text-[12px] font-black uppercase tracking-[0.12em] text-white/60 transition hover:border-white hover:text-white"
              >
                <Eye className="h-4 w-4" />
                View public page
              </Link>
            </section>

            {updateProduct.isSuccess ? (
              <p className="border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
                Product updated successfully.
              </p>
            ) : null}

            {updateProduct.isError ? (
              <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                Product update failed. Check the backend validation payload.
              </p>
            ) : null}
          </aside>
        </form>
      ) : null}
    </AdminShell>
  );
}
