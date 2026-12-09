import { create } from 'zustand';
import type { AdminItem } from '../types';

interface AdminState {
  items: AdminItem[];
  setItems: (items: AdminItem[]) => void;
  clear: () => void;
}

// Client state of this domain only. Server data is read with TanStack Query, not copied here.
export const useAdminStore = create<AdminState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  clear: () => set({ items: [] }),
}));
