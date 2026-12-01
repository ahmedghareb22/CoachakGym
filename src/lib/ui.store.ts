'use client';

import { create } from 'zustand';

interface UiState {
  mobileMenuOpen: boolean;
  hiitTimerOpen: boolean;
  repCount: number;
  selectedBranchId: string;
  setMobileMenuOpen: (open: boolean) => void;
  setHiitTimerOpen: (open: boolean) => void;
  incrementRepCount: () => void;
  setSelectedBranchId: (id: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  mobileMenuOpen: false,
  hiitTimerOpen: false,
  repCount: 0,
  selectedBranchId: 'branch-downtown',
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setHiitTimerOpen: (hiitTimerOpen) => set({ hiitTimerOpen }),
  incrementRepCount: () => set((state) => ({ repCount: state.repCount + 1 })),
  setSelectedBranchId: (selectedBranchId) => set({ selectedBranchId }),
}));
