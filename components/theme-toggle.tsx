"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex items-center gap-2">
      <Switch
        checked={theme === "dark"}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        aria-label="Toggle theme"
        className="data-[state=checked]:bg-[#66c6e0] data-[state=unchecked]:bg-gray-300"
      />
      <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300 select-none">
        Dark mode
      </span>
    </div>
  );
}
