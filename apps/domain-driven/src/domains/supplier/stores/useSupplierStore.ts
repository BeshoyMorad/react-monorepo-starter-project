import { create } from 'zustand';
import type { SupplierItem } from '../types';

interface SupplierState {
  items: SupplierItem[];
  setItems: (items: SupplierItem[]) => void;
  clear: () => void;
}

// Client state of this domain only. Server data is read with TanStack Query, not copied here.
export const useSupplierStore = create<SupplierState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  clear: () => set({ items: [] }),
}));
