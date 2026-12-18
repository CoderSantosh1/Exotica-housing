import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Popups from "@/components/layout/Popups";
import FloatingActions from "@/components/layout/FloatingActions";
import MotionProvider from "@/components/motion/MotionProvider";
import Preloader from "@/components/motion/Preloader";
import { SITE_URL } from "@/lib/data/site";
import "./globals.css";

/* Same fonts as the live exoticahousing.in site */
const benton = localFont({
  variable: "--font-main",
  display: "swap",
  src: [
    { path: "./fonts/BentonSans-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/BentonSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/BentonSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/BentonSans-Bold.woff2", weight: "700", style: "normal" },
  ],
});

const optima = localFont({
  variable: "--font-optima",
  display: "swap",
  src: [
    { path: "./fonts/Optima-Regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/Optima-Medium.woff", weight: "500", style: "normal" },
  ],
});

const freight = localFont({
  variable: "--font-head",
  display: "swap",
  src: [
    { path: "./fonts/Freight-BigLight.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Freight-BigBold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Top builder in Sector 63 Noida - Exotica Housing",
  description:
    "We are top builder in sector 63 Noida that have provided top projects. Exotica housing is the best real estate & infrastructure company across the India.",
  openGraph: {
    locale: "en_IN",
    type: "website",
    siteName: "Exotica Housing",
    images: ["/images/exotica-white.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe7",
  width: "device-width",
  initialScale: 1,
};

const GTM_ID = "GTM-K8WFXC2";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${benton.variable} ${freight.variable} ${optima.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
        <Preloader />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
        <Popups />
        <MotionProvider />
      </body>
    </html>
  );
}
