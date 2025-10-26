import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";
import { ThemeWrapper } from "@/components/theme-wrapper";
import { Toaster } from "sonner";
import { QueryProvider } from "@/components/query-provider";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      afterSignOutUrl={"/"}
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
    >
      <html lang="en">
        <body className={inter.className}>
          <ThemeWrapper>
            <QueryProvider>
              {children}
              <Toaster />
            </QueryProvider>
          </ThemeWrapper>
        </body>
      </html>
    </ClerkProvider>
  );
}
