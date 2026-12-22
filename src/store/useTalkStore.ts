import { create } from "zustand";

interface TalkState {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const useTalkStore = create<TalkState>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
