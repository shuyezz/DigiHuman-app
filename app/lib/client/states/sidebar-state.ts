import { create } from "zustand";

export type SidebarState = {
  sidebarVisible: boolean;
  setSidebarVisible: (visible: boolean) => void;
  toggleSidebar: () => void;
};

//侧边栏开关状态管理组件
export const useSidebarState = create<SidebarState>((set, get) => ({
  sidebarVisible: true,
  setSidebarVisible: (visible: boolean) => {
    let _visible = visible;
    set((prev) => ({
      ...prev,
      sidebarVisible: _visible,
    }));
  },
  toggleSidebar: () => {
    set((prev) => ({
      ...prev,
      sidebarVisible: !prev.sidebarVisible,
    }));
  },
}));
