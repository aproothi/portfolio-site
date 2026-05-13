import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akshit Proothi",
  description:
    "Staff Software Engineer with 15+ years building backend systems, developer tools, and data platforms. Available for freelance and consulting.",
  metadataBase: new URL("https://aproothi.com"),
  openGraph: {
    title: "Akshit Proothi",
    description:
      "Staff Software Engineer with 15+ years building backend systems, developer tools, and data platforms.",
    url: "https://aproothi.com",
    siteName: "Akshit Proothi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshit Proothi",
    description:
      "Staff Software Engineer with 15+ years building backend systems, developer tools, and data platforms.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
