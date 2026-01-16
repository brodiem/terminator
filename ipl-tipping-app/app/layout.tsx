import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IPL Tipping 2026 - Predict & Compete",
  description: "Predict IPL match winners and compete with friends in this exciting tipping competition!",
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
