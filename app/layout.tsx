import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import IntroWrapper from "@/components/IntroWrapper";
import Snowfall from "@/components/Christmas/Snowfall";

export const metadata: Metadata = {
  title: "Jones | UI/UX Designer & Developer",
  description: "Portfolio of Jones – UI/UX Designer & App Developer",
};

export const viewport = {
  themeColor: "#DECDFE",
};

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlex.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <IntroWrapper>{children}</IntroWrapper>
        <Snowfall />
      </body>
    </html>
  );
}
