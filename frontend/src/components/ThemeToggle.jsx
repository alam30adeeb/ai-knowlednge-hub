import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "8px 16px",
        cursor: "pointer",
        borderRadius: "6px",
        border: "none",
        background: dark ? "#fff" : "#111",
        color: dark ? "#111" : "#fff"
      }}
    >
      {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
