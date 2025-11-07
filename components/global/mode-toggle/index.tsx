"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ThemeSwitcher({className}:{className:string}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const fetch = ()=>{
        setMounted(true)
    }
    fetch()
  }, []);
  if (!mounted) return null;

  const isLight = theme === "light";

  return (
    <button
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className={cn(`
        relative flex items-center justify-between w-14 h-7 rounded-full transition-all duration-300
        ${isLight ? "bg-yellow-400/80" : "bg-gray-700/70"}
      `,className)}
      aria-label="Toggle theme"
    >
      {/* Moving thumb */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`
          absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-background flex items-center justify-center shadow-md
          ${isLight ? "translate-x-7" : "translate-x-0"}
        `}
      >
        {isLight ? (
          <Sun className="h-4 w-4 text-yellow-500" />
        ) : (
          <Moon className="h-4 w-4 text-blue-300" />
        )}
      </motion.div>
    </button>
  );
}
