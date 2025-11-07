"use client";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { motion } from "framer-motion";
import { SearchIcon } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function UpperInfoSearchbar() {
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Detect screen width < md (Tailwind md = 768px)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleResize = () => setIsMobile(mediaQuery.matches);
    handleResize(); // check on mount
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  // Focus input on Ctrl+K / Cmd+K
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <motion.div
      initial={{ width: 120 }}
      animate={{
        width: isMobile ? "80%" : isFocused || inputValue ? 280 : 120,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`items-center flex ${isMobile ? "w-full" : "w-fit"}`}
    >
      <InputGroup className="flex-1 min-w-[120px] md:min-w-[120px]">
        {/* Search icon */}
        <InputGroupAddon>
          <SearchIcon className="text-muted-foreground" />
        </InputGroupAddon>

        {/* Input */}
        <InputGroupInput
          ref={inputRef}
          value={inputValue}
          placeholder={isMobile ? 'Search...' : (isFocused ? "Search..." :  '')}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => setInputValue(e.target.value)}
          className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground w-full"
        />

        {/* Shortcut hint (hide on small screens) */}
        <InputGroupAddon align="inline-end" className="gap-1 pointer-events-none hidden md:flex">
          <Kbd>Ctrl</Kbd>
          <span className="text-xs text-muted-foreground">+</span>
          <Kbd>K</Kbd>
        </InputGroupAddon>
      </InputGroup>
    </motion.div>
  );
}
