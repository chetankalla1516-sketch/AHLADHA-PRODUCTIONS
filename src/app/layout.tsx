import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahladha Productions | Premium Photography & Videography",
  description:
    "Capturing your most precious moments with artistic excellence. Wedding photography, pre-wedding shoots, corporate photography, and more in Hyderabad, Telangana.",
  keywords: [
    "wedding photography",
    "pre-wedding shoot",
    "corporate photography",
    "Ahladha Productions",
    "hyderabad photographer",
    "videography",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col">
        <Providers>
          <SiteChrome>{children}</SiteChrome>
        </Providers>
      </body>
    </html>
  );
}

