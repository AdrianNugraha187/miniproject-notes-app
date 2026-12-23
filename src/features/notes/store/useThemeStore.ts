import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type Theme = "light" | "dark";

export type ThemeState = {
  theme: Theme;
};

export type ThemeAction = {
  toggleTheme: () => void;
};

export type ThemeStore = ThemeState & ThemeAction;

const applyThemeToDom = (theme: Theme) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
  }
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set): ThemeStore => ({
      theme: "light",
      toggleTheme: () =>
        set((state) => {
          const nextTheme: Theme = state.theme === "light" ? "dark" : "light";
          applyThemeToDom(nextTheme);
          return { theme: nextTheme };
        }),
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDom(state.theme);
        }
      },
    },
  ),
);

applyThemeToDom(useThemeStore.getState().theme);
