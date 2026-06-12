"use client";

import { FormEvent, useState } from "react";
import { useCategories } from "@/hooks/use-categories";
import { useCreateAdminProduct } from "@/hooks/use-admin-products";
import { PremiumSelect } from "@/components/ui/premium-select";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function CreateProductForm() {
  const { data: categories = [] } = useCategories();
  const createProduct = useCreateAdminProduct();

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [productType, setProductType] = useState<
    "FLOWER" | "EDIBLE" | "OIL" | "ACCESSORY" | "OTHER"
  >("FLOWER");
  const [price, setPrice] = useState("250");
  const [sku, setSku] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("Leaves N Stuff Medical");
  const [sizeLabel, setSizeLabel] = useState("3.5g");
  const [strengthLabel, setStrengthLabel] = useState("Premium grade");
  const [strainType, setStrainType] = useState("Hybrid");
  const [isFeatured, setIsFeatured] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await createProduct.mutateAsync({
      categoryId,
      name,
      slug: createSlug(name),
      sku: sku || undefined,
      description,
      shortDescription,
      productType,
      status: "ACTIVE",
      availability: "IN_STOCK",
      priceCents: Math.round(Number(price) * 100),
      brand,
      sizeLabel,
      strengthLabel,
      strainType,
      isFeatured,
      isAgeRestricted: true,
      isDeliveryAllowed: true,
      isPickupAllowed: true,
      tags: [productType.toLowerCase(), strainType.toLowerCase()].filter(
        Boolean,
      ),
    });

    setName("");
    setSku("");
    setShortDescription("");
    setDescription("");
    setPrice("250");
    setIsFeatured(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[30px] border border-black/5 bg-[var(--surface)] p-5 shadow-sm"
    >
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--olive-dark)]">
        Create product
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Product name
          </span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            placeholder="Premium Indoor Flower"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Category
          </span>
          <PremiumSelect
            name="categoryId"
            value={categoryId}
            placeholder="Select category"
            options={categories.map((category) => ({
              label: category.name,
              value: category.id,
            }))}
            onChange={(value) => setCategoryId(value)}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Type
          </span>
          <PremiumSelect
            name="productType"
            value={productType}
            options={[
              { label: "Flower", value: "FLOWER" },
              { label: "Edible", value: "EDIBLE" },
              { label: "Oil", value: "OIL" },
              { label: "Accessory", value: "ACCESSORY" },
              { label: "Other", value: "OTHER" },
            ]}
            onChange={(value) =>
              setProductType(
                value as "FLOWER" | "EDIBLE" | "OIL" | "ACCESSORY" | "OTHER",
              )
            }
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Price R
          </span>
          <input
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            type="number"
            min="1"
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            SKU
          </span>
          <input
            value={sku}
            onChange={(event) => setSku(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            placeholder="PCS-001"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Brand
          </span>
          <input
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Size
          </span>
          <input
            value={sizeLabel}
            onChange={(event) => setSizeLabel(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Strength
          </span>
          <input
            value={strengthLabel}
            onChange={(event) => setStrengthLabel(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Strain
          </span>
          <input
            value={strainType}
            onChange={(event) => setStrainType(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Short description
          </span>
          <input
            value={shortDescription}
            onChange={(event) => setShortDescription(event.target.value)}
            className="h-14 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 text-sm font-bold outline-none"
            placeholder="Premium indoor hybrid flower."
            required
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[var(--olive-dark)]">
            Description
          </span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="min-h-28 w-full rounded-[18px] bg-[var(--app-bg-soft)] px-4 py-4 text-sm font-bold outline-none"
            placeholder="Full product description..."
            required
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-[22px] bg-[var(--app-bg-soft)] p-4 md:col-span-2">
          <div>
            <p className="text-sm font-black">Feature this product</p>
            <p className="mt-1 text-xs font-bold text-[var(--text-muted)]">
              Featured products can appear on the homepage and top sections.
            </p>
          </div>

          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(event) => setIsFeatured(event.target.checked)}
            className="h-5 w-5 accent-[var(--yellow)]"
          />
        </label>
      </div>

      {createProduct.isError ? (
        <p className="mt-4 rounded-[18px] bg-red-100 px-4 py-3 text-sm font-bold text-red-700">
          Product could not be created. Make sure category is selected and all
          required fields are valid.
        </p>
      ) : null}

      {createProduct.isSuccess ? (
        <p className="mt-4 rounded-[18px] bg-green-100 px-4 py-3 text-sm font-bold text-green-700">
          Product created.
        </p>
      ) : null}

      <button
        disabled={createProduct.isPending}
        className="mt-5 h-14 w-full rounded-full bg-[#263020] text-base font-black text-[var(--cream)] disabled:opacity-50"
      >
        {createProduct.isPending ? "Creating product..." : "Create product"}
      </button>
    </form>
  );
}
