import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
  productId: string;
  variantId: string;
  slug: string;
  title: string;
  variantTitle: string;
  imageUrl?: string;
  price: number;
  discount: number;
  unitPrice: number;
  stock: number;
  quantity: number;
}

export type AddCartItemInput = Omit<CartItem, "quantity" | "unitPrice">;

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  hasHydrated: boolean;
  addItem: (item: AddCartItemInput, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setHasHydrated: (state: boolean) => void;
}

export function calcDiscountedPrice(price: number, discount: number = 0): number {
  if (discount <= 0) return price;
  return Math.max(Math.round(price * (1 - discount / 100)), 0);
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      hasHydrated: false,

      addItem: (input, quantity = 1) => {
        if (input.stock <= 0 || quantity <= 0) return;
        const maxQty = Math.min(input.stock, 20);
        const unitPrice = calcDiscountedPrice(input.price, input.discount);
        const items = get().items;
        const existing = items.find((i) => i.variantId === input.variantId);

        if (existing) {
          const nextQty = Math.min(existing.quantity + quantity, maxQty);
          set({
            items: items.map((i) =>
              i.variantId === input.variantId
                ? { ...i, ...input, unitPrice, quantity: nextQty }
                : i
            ),
          });
          return;
        }

        set({
          items: [
            ...items,
            {
              ...input,
              unitPrice,
              quantity: Math.min(quantity, maxQty),
            },
          ],
        });
      },

      removeItem: (variantId) =>
        set({
          items: get().items.filter((i) => i.variantId !== variantId),
        }),

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId);
          return;
        }
        set({
          items: get().items.map((i) => {
            if (i.variantId !== variantId) return i;
            const maxQty = Math.min(i.stock, 20);
            return { ...i, quantity: Math.min(quantity, maxQty) };
          }),
        });
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      setHasHydrated: (state) => set({ hasHydrated: state }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
