import type { Metadata } from "next";
import HomeClient from "./home-client";

export const metadata: Metadata = {
  title: "Moments That Last - Ahladha Productions",
  description:
    "Hyderabad's most trusted name in wedding photography, pre-wedding shoots, and cinematic videography. Book your session today.",
  openGraph: {
    title: "Moments That Last - Ahladha Productions",
    description:
      "Hyderabad's most trusted name in wedding photography, pre-wedding shoots, and cinematic videography.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function Home() {
  return <HomeClient />;
}
