"use client";

import { useEffect } from "react";
import { Toaster } from "sonner";
import { applyThemeToDocument, useThemeStore } from "@/src/common/lib/store/themeStore";

export default function ThemeSync() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  return <Toaster position="top-center" dir="rtl" richColors theme={theme} />;
}
