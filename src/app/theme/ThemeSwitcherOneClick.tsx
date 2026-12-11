"use client";

import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * `inline` renders a normal in-flow button with a label (used inside the
 * mobile "More" sheet). Default is the fixed top-right desktop toggle.
 */
const ThemeSwitcherOneClick = ({
  seeName,
  inline = false,
  className,
}: {
  seeName: boolean;
  inline?: boolean;
  className?: string;
}) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme !== "light";
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "hover:bg-background/60 transition rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        inline ? "flex w-full items-center gap-3 min-h-11" : "fixed top-2 right-2 hidden md:block",
        seeName && "flex gap-3 items-center",
        className,
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <div className="flex items-center p-3">
        <Icon className="mx-auto stroke-primary h-6 w-6" />
      </div>
      {seeName && <div>{isDark ? "Light theme" : "Dark theme"}</div>}
    </button>
  );
};

export default ThemeSwitcherOneClick;
