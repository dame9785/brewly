import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { CartStore } from '@/types/cart';

// ==========================================
// PUBLIC – CART STORE
// ==========================================

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      // STATE
      items: [],

      // ACTIONS

      // Add product to cart.
      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find((cartItem) => cartItem.productId === item.productId);

          if (existingItem) {
            return {
              items: state.items.map((cartItem) =>
                cartItem.productId === item.productId
                  ? {
                      ...cartItem,
                      quantity: Math.min(cartItem.quantity + 1, cartItem.stock),
                    }
                  : cartItem,
              ),
            };
          }

          if (item.stock <= 0) {
            return state;
          }

          return {
            items: [...state.items, { ...item, quantity: 1 }],
          };
        }),

      // Remove product from cart.
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      // Update product quantity.
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.productId !== productId)
              : state.items.map((item) =>
                  item.productId === productId ? { ...item, quantity: Math.min(quantity, item.stock) } : item,
                ),
        })),

      // Clear entire cart.
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'brewly-cart',
    },
  ),
);

// ==========================================
// PUBLIC – CART SELECTORS
// ==========================================

// Get total quantity of all cart items.
export const useCartTotalItems = () =>
  useCartStore((state) => state.items.reduce((total, item) => total + item.quantity, 0));

// Get total cart price.
export const useCartTotalPrice = () =>
  useCartStore((state) => state.items.reduce((total, item) => total + Number(item.price) * item.quantity, 0));
