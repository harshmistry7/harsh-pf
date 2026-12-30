import { projectData } from "@/data/projectsData";
import ProjectsClient from "@/components/ProjectsClient";
import { PERSON_ID, SITE_URL, projectUrl } from "@/lib/site";

const title = "ERP, Web App & Website Projects | Harsh Mistry";
const description =
  "Projects by Harsh Mistry, including SmApp, a practice management app for a tax firm, plus business websites, Next.js and React apps.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title, description, url: "/projects", siteName: "Harsh Mistry", images: ["/og-image.jpg"], type: "website" },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Projects by Harsh Mistry",
  description,
  url: `${SITE_URL}/projects`,
  creator: { "@id": PERSON_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projectData.map(({ slug, name }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: projectUrl(slug),
      name,
    })),
  },
};

const Projects = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <ProjectsClient projectData={projectData} />
    </>
  );
};

export default Projects;
