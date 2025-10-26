"use client";

import { CustomThemeProvider } from "@/lib/theme-provider";
import { ReactNode } from "react";

interface ThemeWrapperProps {
  children: ReactNode;
}

export function ThemeWrapper({ children }: ThemeWrapperProps) {
  return <CustomThemeProvider>{children}</CustomThemeProvider>;
}
