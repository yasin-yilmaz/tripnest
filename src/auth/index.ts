import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { zustandStorage } from "@/store/storage";

type TToken = {
  access: string;
};

type TAuthState = {
  user: TUser | null;
  token: TToken | null;
  status: "idle" | "signOut" | "signIn";
  setUser: (user: TUser | null) => void;
  signIn: (data: TToken) => void;
  signOut: () => void;
  hydrate: () => void;
};

const useAuth = create<TAuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      status: "idle",
      setUser: (user) => set({ user }),
      signIn: (token) => set({ token, status: "signIn" }),
      signOut: () => set({ token: null, status: "signOut", user: null }),
      hydrate: () => {
        const { token } = get();
        if (token) {
          set({ status: "signIn" });
        } else {
          set({ status: "signOut" });
        }
      },
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);

export default useAuth;

export const getToken = () => useAuth.getState().token;
export const signOut = () => useAuth.getState().signOut();
export const hydrateAuth = () => useAuth.getState().hydrate();
