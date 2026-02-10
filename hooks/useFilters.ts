import { create } from "zustand";
import type { FiltersState } from "../types/targeting";
import { initialFilters } from "../lib/targeting";

interface FiltersStore {
  filters: FiltersState;
  update: <K extends keyof FiltersState>(key: K, value: FiltersState[K]) => void;
  reset: () => void;
}

export const useFilters = create<FiltersStore>((set) => ({
  filters: initialFilters,
  update: (key, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value
      }
    })),
  reset: () => set({ filters: initialFilters })
}));
