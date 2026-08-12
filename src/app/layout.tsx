import type { Metadata } from "next";
import { Inter, Suwannaphum } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const suwannaphum = Suwannaphum({
  variable: "--font-suwannaphum",
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["khmer"],
});

export const metadata: Metadata = {
  title: "GenQR-Card - Generate. Share. Connect.",
  description: "QR មួយ — អត្តសញ្ញាណឌីជីថលរបស់អ្នក",
  manifest: "/manifest.json",
  themeColor: "#2563eb",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${suwannaphum.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
