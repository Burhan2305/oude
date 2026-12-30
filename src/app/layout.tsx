import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageMotion } from "@/components/layout/PageMotion";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const serif = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif-face", display: "swap" });
const sans = Jost({ subsets: ["latin"], variable: "--font-sans-face", display: "swap" });

/** Runs before first paint: motion on unless the visitor prefers reduced motion or switched it off. */
const boot = `(function(){try{var d=document.documentElement,q=new URLSearchParams(location.search).get('motion');if(q==='on'||q==='off'){localStorage.setItem('oude-motion',q);var u=new URL(location.href);u.searchParams.delete('motion');history.replaceState(null,'',u.pathname+u.search+u.hash)}var s=localStorage.getItem('oude-motion');var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(s==='on'||(s!=='off'&&!r))d.classList.add('motion');setTimeout(function(){d.classList.add('reveal-fallback')},4500)}catch(e){}})();`;

export const metadata: Metadata = {
  title: { default: "OUDÉ: Fragrance is an expression of identity", template: "%s | OUDÉ" },
  description: "A concept niche perfume house from Pakistan: distinctive fictional fragrances, a scent discovery guide and a demonstration checkout.",
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#0c0a09" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <SmoothScroll />
        <a href="#main" className="caps fixed top-3 left-3 z-[90] -translate-y-24 bg-gold px-5 py-3 text-obsidian focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main"><PageMotion>{children}</PageMotion></main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
