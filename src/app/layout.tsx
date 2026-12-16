import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Ahladha Productions",
    default: "Ahladha Productions - Premium Photography & Videography",
  },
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
  openGraph: {
    siteName: "Ahladha Productions",
    locale: "en_IN",
    type: "website",
    url: "https://ahladhaproductions.com",
    title: "Ahladha Productions - Premium Photography & Videography",
    description:
      "Capturing your most precious moments with artistic excellence. Wedding photography, pre-wedding shoots, corporate photography, and more in Hyderabad, Telangana.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ahladha Productions - Premium Photography & Videography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@ahladhaproductions",
    title: "Ahladha Productions - Premium Photography & Videography",
    description:
      "Capturing your most precious moments with artistic excellence.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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

