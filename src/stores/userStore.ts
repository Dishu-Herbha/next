import { create } from "zustand";
import { persist } from "zustand/middleware";

type UserState = {
  userCode: string | null;
  customerCode: string | null;
  fullName: string | null;
  moneySign: string | null;
  generation: string | null;
  phase: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUserCode: (code: string) => void;
  setCustomerCode: (code: string) => void;
  setUserSession: (userCode: string, customerCode: string) => void;
  setUserProfile: (
    fullName: string,
    moneySign: string,
    generation?: string,
    phase?: string
  ) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setLoading: (isLoading: boolean) => void;
  resetUser: () => void;
  logout: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userCode: null,
      customerCode: null,
      fullName: null,
      moneySign: null,
      generation: null,
      phase: null,
      isAuthenticated: false,
      isLoading: false,
      setUserCode: (code) => set({ userCode: code }),
      setCustomerCode: (code) => set({ customerCode: code }),
      setUserSession: (userCode, customerCode) =>
        set({ userCode, customerCode, isAuthenticated: true }),
      setUserProfile: (fullName, moneySign, generation, phase) =>
        set({ fullName, moneySign, generation, phase }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setLoading: (isLoading) => set({ isLoading }),
      resetUser: () =>
        set({
          userCode: null,
          customerCode: null,
          fullName: null,
          moneySign: null,
          generation: null,
          phase: null,
          isAuthenticated: false,
        }),
      logout: () =>
        set({
          userCode: null,
          customerCode: null,
          fullName: null,
          moneySign: null,
          generation: null,
          phase: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "user-store",
      partialize: (state) => ({
        userCode: state.userCode,
        customerCode: state.customerCode,
        fullName: state.fullName,
        moneySign: state.moneySign,
        generation: state.generation,
        phase: state.phase,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
