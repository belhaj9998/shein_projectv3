import "./globals.css";
import { ThemeProvider } from "next-themes";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
