import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Repaint.com — Find Painters, Contractors & Paint Vendors Near You",
  description:
    "India's trusted painting marketplace. Connect with verified painters, contractors and paint vendors in your area. Get instant estimates, compare quotes, and book hassle-free.",
  keywords: [
    "painting service",
    "painter near me",
    "paint contractor",
    "paint vendor",
    "home painting",
    "commercial painting",
    "interior painting",
    "exterior painting",
  ],
  openGraph: {
    title: "Repaint.com",
    description: "Your trusted painting marketplace",
    url: "https://repaint.com",
    siteName: "Repaint.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
