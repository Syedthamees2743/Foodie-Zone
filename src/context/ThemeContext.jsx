import { createContext, useContext, useState, useEffect } from "react";
const ThemeContext = createContext();
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [ripple, setRipple] = useState(null);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved);
    else
      setTheme(
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
      );
  }, []);
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  const toggleTheme = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const color = next === "dark" ? "#0f172a" : "#f1f5f9"; // Blue Theme Colors
    setRipple({ x: e.clientX, y: e.clientY, color });
    setTimeout(() => {
      setTheme(next);
      setRipple(null);
    }, 620);
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, ripple }}>
      {children}
    </ThemeContext.Provider>
  );
}
export function useTheme() {
  return useContext(ThemeContext);
}