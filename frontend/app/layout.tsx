import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roava - Road Trip Planner",
  description: "Plan Thailand road trips, discover verified places, and build routes in one workspace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
