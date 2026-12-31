import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PERSON_ID, PORTRAIT_URL, SITE_URL } from "@/lib/site";

const outfit = Outfit({ subsets: ["latin"] });

const description =
  "Harsh Mistry is a freelance full-stack developer in Surat, India. He builds custom ERP and practice management software, web apps and AI automations.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Harsh Mistry | Freelance ERP & Full-Stack Developer in Surat",
  description,
  authors: [{ name: "Harsh Mistry", url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Harsh Mistry | Freelance ERP & Full-Stack Developer",
    description,
    url: "/",
    siteName: "Harsh Mistry",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Harsh Mistry portfolio" }],
    locale: "en_IN",
    type: "website",
  },
  // Title, text and image fall back to each page's Open Graph values
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  // Google Search Console ownership; removing this un-verifies the site
  verification: { google: "3-krtLAuDwimxYLaWFaNe7WgZZZzIJ7SuVjppZg7-RI" },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Harsh Mistry",
      alternateName: "harshmistry",
      url: SITE_URL,
      image: PORTRAIT_URL,
      jobTitle: "Software Engineer",
      description,
      address: { "@type": "PostalAddress", addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
      sameAs: ["https://github.com/harshmistry7", "https://www.linkedin.com/in/harsh-mistry7/"],
      knowsAbout: [
        "ERP development",
        "Practice management software for CA and tax firms",
        "Full-stack web development",
        "Data engineering",
        "AI automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Harsh Mistry",
      // Fallback site names for Google, in order of preference
      alternateName: ["Harsh Mistry Portfolio", "harsh-mistry.vercel.app"],
      url: `${SITE_URL}/`,
      publisher: { "@id": PERSON_ID },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* ✅ Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema),
          }}
        />
      </head>
      <body className={outfit.className}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
