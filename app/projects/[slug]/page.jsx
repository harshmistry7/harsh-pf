import { projectData } from "@/data/projectsData";
import { notFound } from "next/navigation";
import ProjectDetails from "@/components/ProjectDetails";
import { PERSON_ID, SITE_URL, projectUrl } from "@/lib/site";

export async function generateStaticParams() {
  return projectData
    .filter((project) => typeof project.slug === "string" && project.slug.length > 0)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectData.find((p) => p.slug === slug);
  if (!project) return {};
  const title = project.seoTitle ?? `${project.name} | Harsh Mistry`;
  const description =
    project.seoDescription ?? `${project.description}. Features, tech stack and screenshots of ${project.name}, a project by Harsh Mistry.`;
  const image = project.screenshots[0]?.src ?? project.image;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description,
      url: `/projects/${slug}`,
      siteName: "Harsh Mistry",
      images: [{ url: image, alt: project.screenshots[0]?.alt ?? project.name }],
      type: "article",
    },
  };
}

const buildSchema = (project) => {
  const url = projectUrl(project.slug);
  const graph = [
    {
      "@type": project.slug === "smapp" ? "SoftwareApplication" : "CreativeWork",
      "@id": `${url}#project`,
      name: project.name,
      description: project.seoDescription ?? project.description,
      url,
      image: SITE_URL + (project.screenshots[0]?.src ?? project.image),
      creator: { "@id": PERSON_ID },
      ...(project.slug === "smapp" && {
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Desktop",
        featureList: project.keyFeatures.map(({ title }) => title),
      }),
      ...(project.link && { sameAs: project.link }),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
        { "@type": "ListItem", position: 3, name: project.name, item: url },
      ],
    },
  ];
  if (project.video?.startsWith("/")) {
    graph.push({
      "@type": "VideoObject",
      name: `${project.name} demo`,
      description: project.seoDescription,
      thumbnailUrl: SITE_URL + project.videoPoster,
      contentUrl: SITE_URL + project.video,
      uploadDate: "2026-12-23T00:00:00+05:30",
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
};

const ProjectPage = async ({ params }) => {
  const { slug } = await params;
  const project = projectData.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projectData.find((p) => p.slug === project.related);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(project)) }}
      />
      <ProjectDetails
        project={project}
        related={related && { slug: related.slug, name: related.name, description: related.description }}
      />
    </>
  );
};

export default ProjectPage;
