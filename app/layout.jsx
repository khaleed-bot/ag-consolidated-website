import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://agconsolidatedgraphics.com.ng"),
  alternates: { canonical: "./" },
  title: "A&G Branding | Print, Brand & Experience — Abuja, Nigeria",
  description:
    "A&G Consolidated Graphics designs, produces and installs vehicle branding, signage, event builds, large-format print and corporate souvenirs for leading brands across Nigeria.",
  openGraph: {
    title: "A&G Branding | Transforming brands, creating impressions",
    description: "Print, brand and experience production from Abuja, delivered nationwide.",
    images: ["/logo/mark.png"],
    type: "website",
  },
};

export const viewport = { themeColor: "#06140D" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
