import * as React from "react";

type Theme = "light" | "dark" | "system";
type ThemeContextValue = { theme: Theme; setTheme: (theme: Theme) => void };
const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function ThemeProvider({ children, defaultTheme = "light" }: { children: React.ReactNode; defaultTheme?: Theme }) {
  const [theme, setTheme] = React.useState<Theme>(defaultTheme);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem("jobs-theme");
      if (stored === "light" || stored === "dark" || stored === "system") setTheme(stored);
    } catch { /* Storage may be unavailable. */ }
    setReady(true);
  }, []);
  React.useEffect(() => {
    if (!ready) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", dark);
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
    };
    apply();
    try { window.localStorage.setItem("jobs-theme", theme); } catch { /* Storage may be unavailable. */ }
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme, ready]);
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
function useTheme() {
  const value = React.useContext(ThemeContext);
  if (!value) throw new Error("ThemeProvider is required");
  return value;
}
export { ThemeProvider, useTheme };
export type { Theme };