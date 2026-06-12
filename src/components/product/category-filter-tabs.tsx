"use client";

import { shopCategories, type ShopCategorySlug } from "@/lib/shop-categories";

type CategoryFilterTabsProps = {
  activeCategory: string;
  onChange: (category: ShopCategorySlug) => void;
};

export function CategoryFilterTabs({
  activeCategory,
  onChange,
}: CategoryFilterTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-[var(--retail-line)] py-5">
      {shopCategories.map((category) => {
        const isActive = activeCategory === category.slug;

        return (
          <button
            key={category.slug}
            type="button"
            onClick={() => onChange(category.slug)}
            className={
              isActive
                ? "text-sm font-black uppercase tracking-[-0.03em] text-[var(--retail-gold)]"
                : "text-sm font-black uppercase tracking-[-0.03em] text-[var(--retail-muted)] transition hover:text-[var(--retail-black)]"
            }
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
