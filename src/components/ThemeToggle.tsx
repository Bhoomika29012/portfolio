"use client";

import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="
        relative w-10 h-10 rounded-xl
        bg-white/[0.07] backdrop-blur-md
        border border-[var(--border-color)]
        flex items-center justify-center
        text-lg
        transition-all duration-300
        hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]
        hover:scale-110
        group
      "
    >
      <span className="transition-all duration-500 ease-in-out block group-hover:rotate-[360deg]">
        {theme === "dark" ? (
          <Moon size={18} className="text-cyan-400" />
        ) : (
          <Sun size={18} className="text-amber-400" />
        )}
      </span>
    </button>
  );
}
