import { profile, shareImage } from "@/content/portfolio";
import { absoluteUrl, SITE_URL } from "@/lib/siteConfig";

export const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Landry Net",
    legalName: "Landry Net",
    founder: { "@type": "Person", name: profile.name },
    description: profile.tagline,
    url: SITE_URL,
    logo: shareImage.url,
    email: profile.email,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lubumbashi",
      addressRegion: "Haut-Katanga",
      addressCountry: "CD",
    },
    sameAs: [profile.linkedin, profile.github, profile.youtube, profile.x, profile.facebook].filter(Boolean),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Landry Net",
    description: profile.tagline,
    inLanguage: "fr-FR",
    publisher: { "@type": "Organization", name: "Landry Net", url: SITE_URL },
  };
}

export function buildProjectSchema(project: {
  title: string;
  summary?: string | null;
  slug: string;
  image_url?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  technologies?: string[] | null;
}) {
  const url = absoluteUrl(`/projets/${project.slug}`);
  const image = project.image_url ? absoluteUrl(project.image_url) : shareImage.url;
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: project.title,
    description: project.summary || project.title,
    url,
    image,
    datePublished: project.created_at || undefined,
    dateModified: project.updated_at || project.created_at || undefined,
    author: { "@type": "Organization", name: "Landry Net", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Landry Net", url: SITE_URL },
    inLanguage: "fr-FR",
    keywords: project.technologies?.join(", ") || undefined,
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildBlogPostSchema(post: {
  title: string;
  slug: string;
  summary?: string | null;
  cover_url?: string | null;
  published_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  category?: string | null;
  tags?: string[] | null;
  reading_time?: number | null;
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const image = post.cover_url ? absoluteUrl(post.cover_url) : shareImage.url;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#blogpost`,
    headline: post.title,
    description: post.summary || post.title,
    url,
    image,
    datePublished: post.published_at || post.created_at || undefined,
    dateModified: post.updated_at || post.published_at || post.created_at || undefined,
    author: { "@type": "Organization", name: "Landry Net", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Landry Net", url: SITE_URL },
    inLanguage: "fr-FR",
    articleSection: post.category || "Technologie",
    keywords: post.tags?.join(", ") || post.category || undefined,
    timeRequired: post.reading_time ? `PT${post.reading_time}M` : undefined,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function buildBlogIndexSchema() {
  const url = absoluteUrl("/blog");
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name: "Blog & Ressources — Landry Net",
    description: "Articles techniques, guides pratiques et actualités sur les infrastructures réseaux, la cybersécurité et le développement web par Landry Net.",
    inLanguage: "fr-FR",
    publisher: { "@type": "Organization", name: "Landry Net", url: SITE_URL },
  };
}