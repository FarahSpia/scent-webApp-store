import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { userInfo } from "../../types/auth.type";

interface authState {
  user: userInfo;
  isAuthenticate: boolean;
  hasHydrated: boolean;
  login: ({ userId, role }: userInfo) => void;
  logout: () => void;
  setHasHydrated: (state: boolean) => void;
}

const emptyUser: userInfo = {
  userId: undefined,
  role: undefined,
};

export const useAuthStore = create<authState>()(
  persist(
    (set) => ({
      user: emptyUser,
      isAuthenticate: false,
      hasHydrated: false,

      login: ({ userId, role }: userInfo) =>
        set({ user: { userId, role }, isAuthenticate: true }),

      logout: () => {
        set({ user: emptyUser, isAuthenticate: false });
        useAuthStore.persist.clearStorage(); // optional: removes "auth-storage" from localStorage
      },

      setHasHydrated: (state) => set({ hasHydrated: state }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticate: state.isAuthenticate,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
