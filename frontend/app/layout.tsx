import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roava — Road Trip Community Platform",
  description: "วางแผน Road Trip ค้นหาสถานที่ และสร้างเส้นทางในที่เดียว",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
