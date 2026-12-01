'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/lib/constants';
import type { ProductCategory } from '@/types';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface ShopState {
  wishlistIds: string[];
  selectedCategory: ProductCategory | 'all';
  searchQuery: string;
  sortBy: SortOption;
  wishlistOnly: boolean;
  toggleWishlist: (productId: string) => void;
  setCategory: (category: ProductCategory | 'all') => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: SortOption) => void;
  setWishlistOnly: (only: boolean) => void;
  resetFilters: () => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      wishlistIds: [],
      selectedCategory: 'all',
      searchQuery: '',
      sortBy: 'featured',
      wishlistOnly: false,
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlistIds: state.wishlistIds.includes(productId)
            ? state.wishlistIds.filter((id) => id !== productId)
            : [...state.wishlistIds, productId],
        })),
      setCategory: (selectedCategory) => set({ selectedCategory }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setSortBy: (sortBy) => set({ sortBy }),
      setWishlistOnly: (wishlistOnly) => set({ wishlistOnly }),
      resetFilters: () =>
        set({
          selectedCategory: 'all',
          searchQuery: '',
          sortBy: 'featured',
          wishlistOnly: false,
        }),
    }),
    {
      name: STORAGE_KEYS.wishlist,
      partialize: (state) => ({ wishlistIds: state.wishlistIds }),
    }
  )
);
