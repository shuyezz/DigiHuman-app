import { create } from "zustand";

export type NavigationState = {
  itemLayoutId: string;
  setItemLayoutId: (layoutId: string) => void;
};

export const useNavigationState = create<NavigationState>((set, get) => ({
  itemLayoutId: "",
  setItemLayoutId: (layoutId: string) => {
    set((prev) => ({
      ...prev,
      layoutId,
    }));
  },
}));
