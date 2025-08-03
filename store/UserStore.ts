import AsyncStorage from "@react-native-async-storage/async-storage";
import { Session, User } from "@supabase/supabase-js";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface UserStore {
  user: User | null;
  setUser: (user: User | null) => void;
  

  session: any;
  setSession: (session: Session | null) => void;

  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
}

export const useUserStore = create(
  persist<UserStore>(
    (set) => ({
      user: null,
      session: null,
      isLoggedIn: false,

      setUser: (user: User | null) => set((state) => ({ user })),
      setSession: (session: Session | null) => set((state) => ({ session })),
      setIsLoggedIn: (isLoggedIn: boolean) => set((state) => ({ isLoggedIn })),
    }),
    {
      name: "fintechcrypo-user-store",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
export const useHydrated = () => useUserStore.persist.hasHydrated();
