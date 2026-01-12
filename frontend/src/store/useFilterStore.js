import { create } from "zustand";

const MIN_PRICE = 0;
const MAX_PRICE = 100;

export const useFilterStore = create((set) => ({
  filters: {
    category: "",
    size: [],
    color: "",
    minPrice: MIN_PRICE,
    maxPrice: MAX_PRICE,
  },

  setCategory: (category) =>
    set((state) => ({
      filters: {
        ...state.filters,
        category:
          state.filters.category === category ? "" : category,
      },
    })),

  toggleSize: (size) =>
    set((state) => ({
      filters: {
        ...state.filters,
        size: state.filters.size.includes(size)
          ? state.filters.size.filter((s) => s !== size)
          : [...state.filters.size, size],
      },
    })),

  setColor: (color) =>
    set((state) => ({
      filters: {
        ...state.filters,
        color: state.filters.color === color ? "" : color,
      },
    })),

  setPriceRange: (min, max) =>
    set((state) => ({
      filters: {
        ...state.filters,
        minPrice: min,
        maxPrice: max,
      },
    })),

  resetFilters: () =>
    set({
      filters: {
        category: "",
        size: [],
        color: "",
        minPrice: MIN_PRICE,
        maxPrice: MAX_PRICE,
      },
    }),
}));
