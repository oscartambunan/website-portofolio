import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Alex_Brush } from "next/font/google";
import { siteMetadata } from "@/data/profile";
import { LanguageProvider } from "@/context/LanguageContext";
import SplashScreen from "@/components/ui/SplashScreen";
import CursorAmbient from "@/components/ui/CursorAmbient";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
  preload: true,
});

const alexBrush = Alex_Brush({
  variable: "--font-alex-brush",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  metadataBase: new URL(siteMetadata.siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: "Oscar Tambunan Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Oscar Victorious Putra Tambunan",
  jobTitle: "Junior Full-Stack Developer & DevOps Engineer",
  description: siteMetadata.description,
  url: siteMetadata.siteUrl,
  email: "oss.tam1137@gmail.com",
  sameAs: [
    "https://www.linkedin.com/in/haioscartambunan",
    "https://instagram.com/oss_tam",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Gunadarma",
  },
  knowsAbout: [
    "Web Development",
    "DevOps",
    "PHP",
    "MySQL",
    "Linux Administration",
    "Proxmox VE",
    "Self-Hosted Systems",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${alexBrush.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#0d0d0d] text-white font-sans antialiased relative selection:bg-[#c5a059]/35 selection:text-[#0d0d0d]">
        <SplashScreen />
        <CursorAmbient />
        <div className="relative z-10">
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </div>
      </body>
    </html>
  );
}
