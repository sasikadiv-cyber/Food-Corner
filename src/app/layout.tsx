import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Food Corner — Real food, made to crave.",
  description:
    "Home-cooked meals made fresh daily. Browse the menu, build your order and get satisfying bites delivered straight to your door.",
};

export const viewport: Viewport = {
  themeColor: "#f1efe9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
