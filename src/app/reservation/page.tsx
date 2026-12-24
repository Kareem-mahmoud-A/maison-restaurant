import type { Metadata } from "next";
import { ReservationForm } from "@/components/reservation";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Book a table at Maison. Send the form below, or message us on WhatsApp and we will confirm.",
  alternates: {
    canonical: "/reservation",
  },
  openGraph: {
    title: "Reservations | Maison",
    description:
      "Book a table at Maison in Zamalek, for a long dinner or a table for a few.",
    url: "/reservation",
    images: [
      {
        url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Booking a table at Maison",
      },
    ],
  },
};

export default function ReservationPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-surface/50 border-b border-border/40 py-12 sm:py-16 mb-10 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            Reservations
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            Book a table at Maison
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            Send the details below and we will come back to you the same day to confirm the table. For a party of more than eight, message us on WhatsApp instead.
          </p>
        </div>
      </div>

      {/* Main Reservation Form Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ReservationForm />
      </div>

    </div>
  );
}
