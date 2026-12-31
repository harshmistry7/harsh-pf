import { projectData } from "@/data/projectsData";
import { PORTRAIT_URL, SITE_URL, projectUrl } from "@/lib/site";

export default function sitemap() {
  return [
    { url: SITE_URL, images: [PORTRAIT_URL] },
    { url: `${SITE_URL}/projects` },
    ...projectData.map(({ slug, image, screenshots, updated }) => ({
      url: projectUrl(slug),
      // Set `updated` only when a page's content really changes
      ...(updated && { lastModified: updated }),
      images: [image, ...screenshots.map(({ src }) => src)].map((src) => SITE_URL + src),
    })),
    { url: `${SITE_URL}/contact` },
  ];
}
