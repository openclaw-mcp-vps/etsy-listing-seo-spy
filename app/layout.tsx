import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Listing SEO Spy – Outsmart Your Competitors",
  description:
    "Analyze competitor Etsy listings to uncover high-performing keywords, pricing strategies, and listing optimization techniques."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="10ed3bbe-ee4b-4155-b298-92fe3f8caa44"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
