import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhedikhor–Ransin Iron Prospect | Geological Report",
  description: "Preliminary Follow-up Field Investigation, Ransin–Kitteni VDC, Baglung District, Western Nepal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="brochure-page">{children}</div>
      </body>
    </html>
  );
}
