import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IceLab Pro — Digital Ice Cream Laboratory",
  description:
    "A personal digital laboratory for ice cream and frozen dessert formulation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
