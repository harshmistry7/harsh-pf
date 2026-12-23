import { projectData } from "@/data/projectsData";
import ProjectsClient from "@/components/ProjectsClient";

export const metadata = {
  title: "Projects | Harsh Mistry",
  description:
    "Explore the engineering and software development projects of Harsh Mistry. Showcase of full-stack apps, business systems, AI integrations, and cloud solutions.",
  alternates: {
    canonical: "https://harsh-mistry.vercel.app/projects",
  },
  openGraph: {
    title: "Projects by Harsh Mistry",
    description:
      "Explore full-stack web and software engineering portfolio projects built by Harsh Mistry.",
    url: "https://harsh-mistry.vercel.app/projects",
    type: "website",
  },
};

const Projects = () => {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Projects Showcase by Harsh Mistry",
    "description": "A collection of software development, AI, and web projects by Harsh Mistry.",
    "url": "https://harsh-mistry.vercel.app/projects",
    "creator": {
      "@type": "Person",
      "name": "Harsh Mistry",
      "alternateName": ["harshmistry", "harshmisty"]
    },
    "about": {
      "@type": "Thing",
      "name": "Software Engineering, Web Development, and AI/ML Projects"
    },
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": projectData.length,
      "itemListElement": projectData.map((project, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://harsh-mistry.vercel.app/projects/${project.slug}`,
        "name": project.name,
        "description": project.description
      }))
    }
  };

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
