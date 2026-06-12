"use client";

import { useEffect, useState } from "react";

const storageKey = "premium-cannabis-demo-favourites-v1";

function readFavourites() {
  if (typeof window === "undefined") return new Set<string>();

  try {
    const saved = window.localStorage.getItem(storageKey);
    const ids = saved ? (JSON.parse(saved) as string[]) : [];
    return new Set(ids);
  } catch {
    return new Set<string>();
  }
}

function writeFavourites(favourites: Set<string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey, JSON.stringify([...favourites]));
}

export function useDemoFavourites() {
  const [favourites, setFavourites] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setFavourites(readFavourites());
  }, []);

  function isFavourite(productId: string) {
    return favourites.has(productId);
  }

  function toggleFavourite(productId: string) {
    setFavourites((current) => {
      const next = new Set(current);

      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }

      writeFavourites(next);
      return next;
    });
  }

  return {
    favourites,
    isFavourite,
    toggleFavourite,
  };
}
