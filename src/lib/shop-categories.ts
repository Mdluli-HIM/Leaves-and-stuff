export type ShopCategorySlug =
  | "all"
  | "flower"
  | "edibles"
  | "oils"
  | "cbd"
  | "pre-rolls"
  | "accessories"
  | "vapes"
  | "sleep"
  | "relax";

export const shopCategories: {
  label: string;
  slug: ShopCategorySlug;
  aliases: string[];
}[] = [
  {
    label: "ALL PRODUCTS",
    slug: "all",
    aliases: [],
  },
  {
    label: "FLOWER",
    slug: "flower",
    aliases: ["flower", "cat-flower", "FLOWER"],
  },
  {
    label: "EDIBLES",
    slug: "edibles",
    aliases: ["edible", "edibles", "cat-edibles", "EDIBLE"],
  },
  {
    label: "OILS",
    slug: "oils",
    aliases: ["oil", "oils", "cat-oils", "OIL"],
  },
  {
    label: "CBD",
    slug: "cbd",
    aliases: ["cbd", "CBD"],
  },
  {
    label: "PRE-ROLLS",
    slug: "pre-rolls",
    aliases: ["pre-roll", "pre-rolls", "pre rolls", "cat-pre-rolls"],
  },
  {
    label: "ACCESSORIES",
    slug: "accessories",
    aliases: ["accessory", "accessories", "cat-accessories", "ACCESSORY"],
  },
  {
    label: "VAPES",
    slug: "vapes",
    aliases: ["vape", "vapes", "cat-vapes"],
  },
  {
    label: "SLEEP",
    slug: "sleep",
    aliases: ["sleep", "night", "night profile"],
  },
  {
    label: "RELAX",
    slug: "relax",
    aliases: ["relax", "relaxing", "balanced"],
  },
];

type FilterableProduct = {
  productType?: string;
  categoryId?: string;
  category?: {
    id?: string;
    name?: string;
    slug?: string;
  };
  strainType?: string;
  strengthLabel?: string;
  name?: string;
  slug?: string;
  brand?: string;
  tags?: string[];
};

function clean(value: unknown) {
  return String(value ?? "").toLowerCase().trim();
}

export function filterProductsByCategory<T extends FilterableProduct>(
  products: T[],
  categorySlug: string,
) {
  if (!categorySlug || categorySlug === "all") {
    return products;
  }

  const category = shopCategories.find((item) => item.slug === categorySlug);

  if (!category) {
    return products;
  }

  const aliases = category.aliases.map(clean);

  return products.filter((product) => {
    const values = [
      product.productType,
      product.categoryId,
      product.category?.id,
      product.category?.name,
      product.category?.slug,
      product.strainType,
      product.strengthLabel,
      product.name,
      product.slug,
      product.brand,
      ...(product.tags ?? []),
    ].map(clean);

    return aliases.some((alias) =>
      values.some((value) => value === alias || value.includes(alias)),
    );
  });
}
