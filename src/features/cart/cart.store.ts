'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/lib/constants';
import type { CartItem, LocalizedString, ProductVisualKind } from '@/types';

interface AddToCartPayload {
  productId: string;
  slug: string;
  name: LocalizedString;
  price: number;
  size: string;
  color: string;
  quantity?: number;
  visualKind: ProductVisualKind;
  imageUrl?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  toggleOpen: () => void;
  addItem: (payload: AddToCartPayload) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      setOpen: (open) => set({ isOpen: open }),
      toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),
      addItem: (payload) =>
        set((state) => {
          const qtyToAdd = payload.quantity ?? 1;
          const existingIndex = state.items.findIndex(
            (item) =>
              item.productId === payload.productId &&
              item.size === payload.size &&
              item.color === payload.color
          );
          if (existingIndex > -1) {
            const updated = [...state.items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + qtyToAdd,
            };
            return { items: updated, isOpen: true };
          }
          return {
            items: [
              ...state.items,
              {
                productId: payload.productId,
                slug: payload.slug,
                name: payload.name,
                price: payload.price,
                size: payload.size,
                color: payload.color,
                quantity: qtyToAdd,
                visualKind: payload.visualKind,
                imageUrl: payload.imageUrl,
              },
            ],
            isOpen: true,
          };
        }),
      removeItem: (productId, size, color) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.size === size && item.color === color)
          ),
        })),
      updateQuantity: (productId, size, color, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (item) =>
                  !(item.productId === productId && item.size === size && item.color === color)
              ),
            };
          }
          return {
            items: state.items.map((item) =>
              item.productId === productId && item.size === size && item.color === color
                ? { ...item, quantity }
                : item
            ),
          };
        }),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: STORAGE_KEYS.cart,
      partialize: (state) => ({ items: state.items }),
    }
  )
);
