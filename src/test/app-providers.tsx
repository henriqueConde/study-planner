import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";
import { CustomThemeProvider } from "@/lib/theme-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return (
    <CustomThemeProvider>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    </CustomThemeProvider>
  );
}
