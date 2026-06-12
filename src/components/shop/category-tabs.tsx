"use client";

import { Category } from "@/types/product";
import { cn } from "@/lib/cn";

export function CategoryTabs({
  categories,
  selectedCategory,
  onSelectCategory,
}: {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}) {
  return (
    <div className="app-scrollbar flex gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => onSelectCategory("all")}
        className={cn(
          "shrink-0 rounded-full px-5 py-3 text-xs font-black uppercase tracking-tight transition",
          selectedCategory === "all"
            ? "bg-[var(--yellow)] text-[var(--text-main)]"
            : "bg-[var(--surface)] text-[var(--olive-dark)]",
        )}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          className={cn(
            "shrink-0 rounded-full px-5 py-3 text-xs font-black uppercase tracking-tight transition",
            selectedCategory === category.id
              ? "bg-[var(--yellow)] text-[var(--text-main)]"
              : "bg-[var(--surface)] text-[var(--olive-dark)]",
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
