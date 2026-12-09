import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { zustandStorage } from "./storage";

type TCartStore = {
  item: TICartItem | null;

  addItem: (item: TICartItem) => void;
  removeItem: () => void;
  getItem: () => TICartItem | null;
  getTotalPrice: () => number;
};

const useCartStore = create<TCartStore>()(
  persist(
    (set, get) => ({
      item: null,
      addItem: (item) => set({ item }),
      removeItem: () => set({ item: null }),
      getItem: () => get().item,
      getTotalPrice: () => {
        const item = get().item;
        return item ? item.price_per_night * item.days : 0;
      },
    }),
    {
      name: "cart-store",
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);

export default useCartStore;
