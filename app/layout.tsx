import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flight Booking - Search & Book Flights",
  description: "Search and book flights with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
