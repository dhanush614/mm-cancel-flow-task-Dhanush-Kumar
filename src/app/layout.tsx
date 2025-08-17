import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

// Import DM Sans from next/font/google
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Migrate Mate | Profile"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} font-sans antialiased`}
        style={{ fontFamily: "'DM Sans', Arial, Helvetica, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}