import type { Metadata } from "next";
import "./globals.css";
import { shadiFontVariables } from "@/lib/shadi/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://manahil.cinorium.com"),
  title: "Manahil by Cinorium",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={shadiFontVariables}>
      <body>{children}</body>
    </html>
  );
}
