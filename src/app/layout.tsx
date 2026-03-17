import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WindowWork — Virtual Workspace Ambiance",
  description:
    "Select a virtual workspace — train, plane, or cafe — and see a moving background through a realistic window frame while you work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-black text-white font-sans">
        {children}
      </body>
    </html>
  );
}
