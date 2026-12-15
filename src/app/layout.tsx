import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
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
    <Providers>
      <html lang="en" className="scroll-smooth">
        <body className="antialiased min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </body>
      </html>
    </Providers>
  );
}