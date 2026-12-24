import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { restaurantConfig } from "@/config/restaurant";
import { Navbar } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { WhatsAppFloatingButton } from "@/components/ui";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kareem-mahmoud-a.github.io/maison-restaurant";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${restaurantConfig.name} | Fine dining in Cairo`,
    template: `%s | ${restaurantConfig.name.split("|")[0].trim()}`,
  },
  description: restaurantConfig.tagline,
  keywords: [
    "fine dining Cairo",
    "Maison restaurant",
    "Maison Restaurant",
    "restaurants in Zamalek",
    "wagyu steak",
    "fine dining Cairo",
    "book a table Cairo",
    "Fine Dining Cairo",
  ],
  authors: [{ name: restaurantConfig.name }],
  creator: restaurantConfig.name,
  publisher: restaurantConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_EG",
    url: siteUrl,
    title: `${restaurantConfig.name} | Fine dining in Cairo`,
    description: restaurantConfig.tagline,
    siteName: restaurantConfig.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Maison, Zamalek, Cairo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${restaurantConfig.name} | Fine dining in Cairo`,
    description: restaurantConfig.tagline,
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  alternates: {
    canonical: "./",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cairo.variable}>
      <body className="bg-background text-foreground font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
