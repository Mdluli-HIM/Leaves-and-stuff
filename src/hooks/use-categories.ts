"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { CategoriesResponse } from "@/types/category";

async function getCategories() {
  const response = await api.get<CategoriesResponse>("/categories");
  return response.data.data.categories;
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
}
