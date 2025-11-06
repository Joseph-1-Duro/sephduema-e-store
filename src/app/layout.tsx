import { karla } from "@/fonts";
import { Metadata } from "next";

import "../scss/style.scss"
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Sephduema's Store",
  description: "E-commerce store"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${karla.variable}`}>
        {/* add a simple banner here */}
        <header>
          <Navbar />
        </header>
        {children}
      </body>
    </html>
  );
}
