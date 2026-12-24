import type { Metadata } from "next";
import { AboutSection } from "@/components/layout";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "How Maison began in 2016, what it is trying to do, and the kitchen team behind it.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Our story | Maison",
    description:
      "The history of Maison, and how this kitchen works.",
    url: "/about",
    images: [
      {
        url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "The story of Maison",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Page Header Banner */}
      <div className="bg-surface/50 border-b border-border/40 py-12 mb-8 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-semibold text-primary tracking-widest uppercase">
            About Maison
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mt-2">
            An old kitchen, done properly
          </h1>
        </div>
      </div>

      {/* Story Section Component */}
      <AboutSection />
    </div>
  );
}
