import { create } from 'zustand';

interface ClientState {
  /** Name shown in the UI until real authentication exists. */
  displayName: string;
  setDisplayName: (displayName: string) => void;
}

export const useClientStore = create<ClientState>()((set) => ({
  displayName: 'Guest',
  setDisplayName: (displayName) => set({ displayName }),
}));
