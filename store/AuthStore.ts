import { create } from "zustand";

type User = {
  email: string;
  isAdmin: boolean;
  id: string;
  name: string;
};

type AuthStore = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>()((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}));
