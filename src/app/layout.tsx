import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AAVRO Activity Hub",
  description: "AAVRO calendar management application",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
