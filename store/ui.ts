import { create } from "zustand";

interface UIStore {
  profileOpen: boolean;
  openProfile: () => void;
  closeProfile: () => void;
}

export const useUI = create<UIStore>()((set) => ({
  profileOpen: false,
  openProfile: () => set({ profileOpen: true }),
  closeProfile: () => set({ profileOpen: false }),
}));