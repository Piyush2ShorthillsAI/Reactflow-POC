import { create } from 'zustand';
import { SidebarState } from '@/types/flow.types';

interface FlowStore extends SidebarState {
  openSidebar: (nodeId: string, nodeType: string) => void;
  closeSidebar: () => void;
}

export const useFlowStore = create<FlowStore>((set) => ({
  isOpen: false,
  nodeId: null,
  nodeType: null,
  openSidebar: (nodeId: string, nodeType: string) =>
    set({ isOpen: true, nodeId, nodeType }),
  closeSidebar: () => set({ isOpen: false, nodeId: null, nodeType: null }),
}));

