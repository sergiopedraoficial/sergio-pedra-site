import { create } from "zustand";

export type CookieConsentStatus = "pending" | "accepted" | "rejected";

interface CookieConsentState {
  status: CookieConsentStatus;
  setStatus: (status: CookieConsentStatus) => void;
}

export const useCookieConsentStore = create<CookieConsentState>()((set) => ({
  status: "pending",
  setStatus: (status) => set({ status }),
}));
