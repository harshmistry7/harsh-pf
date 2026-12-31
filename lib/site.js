export const SITE_URL = "https://harsh-mistry.vercel.app";

// One identity for every page's structured data to point at
export const PERSON_ID = `${SITE_URL}/#person`;

// Square and text-free, as Google asks for search thumbnails (og-image.jpg is the wide social card)
export const PORTRAIT_URL = `${SITE_URL}/harsh-mistry.jpg`;

export const projectUrl = (slug) => `${SITE_URL}/projects/${slug}`;
