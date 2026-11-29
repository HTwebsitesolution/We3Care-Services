import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Fraunces, Piazzolla } from "next/font/google";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CornerDock } from "../components/CornerDock";
import { MotionRoot } from "../components/MotionRoot";
import { SiteScope } from "../components/SiteScope";
import "./globals.css";
import "./site.css";

const display = Piazzolla({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-face",
  display: "swap",
});

const warm = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-warm-face",
  display: "swap",
});

const body = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "We3Care Services",
    template: "%s | We3Care Services",
  },
  description:
    "Support at home for adults who want to keep the shape of their day. We3Care Services Limited.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${warm.variable} ${body.variable}`}>
      <body>
        <SiteScope />
        <MotionRoot />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <CornerDock />
      </body>
    </html>
  );
}
