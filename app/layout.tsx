
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Inventra — Know Your Stock. Control Your Business.",
    template: "%s | Inventra",
  },
  description:
    "Take control of your business with Inventra. Smart inventory management, barcode scanning, point of sale, sales analytics and more.",
  applicationName: "Inventra",
  keywords: [
    "inventory management",
    "stock management",
    "point of sale",
    "business management",
    "barcode scanner",
    "Inventra",
  ],
  authors: [{ name: "Inventra" }],
  openGraph: {
    title: "Inventra — Know Your Stock. Control Your Business.",
    description:
      "One powerful platform to manage inventory, sales and your entire business.",
    siteName: "Inventra",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080B18",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
