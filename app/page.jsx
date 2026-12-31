// import Image from "next/image";

import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Cta from "@/components/Cta";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import Work from "@/components/Work";
import { PERSON_ID, PORTRAIT_URL, SITE_URL } from "@/lib/site";

// Tells Google which image to show beside the home page in search results
const homeSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: "Harsh Mistry",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": PERSON_ID },
  primaryImageOfPage: { "@type": "ImageObject", url: PORTRAIT_URL, width: 1200, height: 1200 },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <Hero />
      <About />
      <Certifications />
      <Services />
      <Work />
      <Reviews />
      <Cta />
    </main>
  );
}
