import type { Metadata } from "next";
import "./globals.css";
import dynamic from "next/dynamic";

// Dynamic imports para code splitting
const Navbar = dynamic(() => import("@/components/Navbar"), {
  ssr: true,
});

const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: true,
});

export const metadata: Metadata = {
  title: "Tienda Online",
  description: "Descubre nuestra selección exclusiva de productos artesanales, elaborados con los mejores ingredientes y técnicas tradicionales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

