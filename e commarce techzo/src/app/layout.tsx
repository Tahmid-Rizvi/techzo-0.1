import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Techzo | Modern Tech E-Commerce",
  description: "Techzo online electronics and gadgets store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
