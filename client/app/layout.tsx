import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/lib/provider/ReduxProvide";
import Wrapper from "./wrapper";
import { ThemeProvider } from "next-themes";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <ReduxProvider>
          <ThemeProvider attribute="class" enableSystem defaultTheme="system">
            <Wrapper>
              <main>{children}</main>
            </Wrapper>
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
