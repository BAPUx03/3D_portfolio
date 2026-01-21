import { create } from 'zustand';

interface DimensionModeState {
  is3DMode: boolean;
  toggle3DMode: () => void;
  set3DMode: (value: boolean) => void;
}

export const useDimensionMode = create<DimensionModeState>((set) => ({
  is3DMode: true,
  toggle3DMode: () => set((state) => ({ is3DMode: !state.is3DMode })),
  set3DMode: (value: boolean) => set({ is3DMode: value }),
}));
