import { create } from "zustand";

type CartPreviewState = {
  totalItems: number;
  subtotalCents: number;
  setCartPreview: (payload: {
    totalItems: number;
    subtotalCents: number;
  }) => void;
  resetCartPreview: () => void;
};

export const useCartStore = create<CartPreviewState>((set) => ({
  totalItems: 0,
  subtotalCents: 0,

  setCartPreview: (payload) =>
    set({
      totalItems: payload.totalItems,
      subtotalCents: payload.subtotalCents,
    }),

  resetCartPreview: () =>
    set({
      totalItems: 0,
      subtotalCents: 0,
    }),
}));
