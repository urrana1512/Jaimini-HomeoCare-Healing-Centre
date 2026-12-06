import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactDock from "@/components/layout/ContactDock";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jaimini Homeocare & Healing Centre | Dr. Niyati Rana",
  description: "Premium holistic wellness by Dr. Niyati Rana. Experience complete mind-body-spirit transformation through Homeopathy, Reiki Healing, Lama Fera, Tarot, and Crystal Products.",
  icons: {
    icon: "/images/jaimini_logo.png",
    apple: "/images/jaimini_logo.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" 
          rel="stylesheet" 
        />
        <link rel="preload" as="image" href="/images/clinic-hero-1280.avif" type="image/avif" />
        <link rel="preload" as="image" href="/images/doctor/hero-portrait-960.avif" type="image/avif" />
      </head>
      <body className="min-h-full flex flex-col bg-cream-white text-deep-charcoal relative">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer />
          </WishlistProvider>
        </CartProvider>

        <ContactDock />
      </body>
    </html>
  );
}
