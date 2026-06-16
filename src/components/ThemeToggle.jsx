import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      className="btn btn-secondary"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <>
          <SunMedium size={18} />
          Light
        </>
      ) : (
        <>
          <MoonStar size={18} />
          Dark
        </>
      )}
    </button>
  );
}