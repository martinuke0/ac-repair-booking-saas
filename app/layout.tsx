import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AC Repair Booking | Fast Same-Day Service",
  description: "Book AC repair in high-demand areas. Reliable, fast, local technicians.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
