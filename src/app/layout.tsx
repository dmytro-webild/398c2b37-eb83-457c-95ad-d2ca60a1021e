import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Fantasy Shaqlawa Castle | Fairytale Destination in Erbil',
  description: 'Step into a fairytale at Fantasy Shaqlawa Castle, a captivating tourist attraction in Erbil, Kurdistan. Discover stunning photo opportunities, visitor amenities, and a magical mountain escape.',
  keywords: ["Fantasy Shaqlawa Castle, Erbil, Kurdistan, tourist attraction, fairytale, photography, social media, family outing, unique experiences, castle, Shaqlawa mountains"],
  openGraph: {
    "title": "Fantasy Shaqlawa Castle | Fairytale Destination in Erbil",
    "description": "Step into a fairytale at Fantasy Shaqlawa Castle, a captivating tourist attraction in Erbil, Kurdistan. Discover stunning photo opportunities, visitor amenities, and a magical mountain escape.",
    "url": "https://www.fantasyshaqlawacastle.com",
    "siteName": "Fantasy Shaqlawa Castle",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/view-castle-with-fog-nature-landscape_23-2150743784.jpg",
        "alt": "Fantasy Shaqlawa Castle against a sunset mountain backdrop"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Fantasy Shaqlawa Castle | Fairytale Destination in Erbil",
    "description": "Step into a fairytale at Fantasy Shaqlawa Castle, a captivating tourist attraction in Erbil, Kurdistan. Discover stunning photo opportunities, visitor amenities, and a magical mountain escape.",
    "images": [
      "http://img.b2bpic.net/free-photo/view-castle-with-fog-nature-landscape_23-2150743784.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
