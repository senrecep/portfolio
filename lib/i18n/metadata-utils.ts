import type { Metadata } from "next";
import { defaultLanguage, languageCodes } from "./config";
import type { Profile, SEOMetadata, SkillCategory } from "./content-loader";

// "Kubernetes (GKE, Helm)" becomes "Kubernetes", "GKE", "Helm": commas inside
// one entry would break the keywords meta tag, and schema.org wants one topic each.
export function extractSkillTerms(
  skills: (string | SkillCategory)[] = [],
): string[] {
  const terms = skills
    .flatMap((skill) => (typeof skill === "string" ? skill : skill.items))
    // "hooks" and "subagents" mean nothing without "Claude Code" next to them.
    .flatMap((item) =>
      item.startsWith("Claude Code") ? "Claude Code" : item.split(/[(),（）]/),
    )
    .map((term) => term.trim())
    .filter(Boolean);
  return [...new Set(terms)];
}

export function extractKeywordsFromProfile(profile: Profile): string[] {
  const keywords = new Set<string>();

  // Personal Info
  if (profile.personalInfo.name) keywords.add(profile.personalInfo.name);
  if (profile.personalInfo.position)
    keywords.add(profile.personalInfo.position);

  // Projects
  if (profile.projects) {
    for (const project of profile.projects) {
      keywords.add(project.title);
      if (project.tags) {
        for (const tag of project.tags) {
          keywords.add(tag);
        }
      }
    }
  }

  // Skills
  for (const term of extractSkillTerms(profile.skills)) keywords.add(term);

  // Blog Posts
  if (profile.blogPosts) {
    for (const post of profile.blogPosts) {
      keywords.add(post.title);
    }
  }

  return Array.from(keywords);
}

export function buildMetadataWithAbsoluteUrls(
  metadata: SEOMetadata,
  siteUrl: string,
  additionalConfig?: {
    url?: string;
    locale?: string;
    path?: string;
  },
): Metadata {
  const baseUrl = new URL(siteUrl);
  const currentLang = additionalConfig?.locale || defaultLanguage;
  const path = additionalConfig?.path || "";

  // Build hreflang alternates for all languages
  const languages: Record<string, string> = {};
  for (const lang of languageCodes) {
    languages[lang] = `${siteUrl}/${lang}${path}`;
  }
  // Add x-default pointing to the default language
  languages["x-default"] = `${siteUrl}/${defaultLanguage}${path}`;

  return {
    ...metadata,
    metadataBase: baseUrl,
    alternates: {
      canonical: `${siteUrl}/${currentLang}${path}`,
      languages,
    },
    openGraph: {
      ...metadata.openGraph,
      url: additionalConfig?.url || siteUrl,
      locale: additionalConfig?.locale,
      images: metadata.openGraph?.images?.map((img) => ({
        ...img,
        url: new URL(img.url, baseUrl).toString(),
      })),
    },
    twitter: {
      ...metadata.twitter,
      images: metadata.twitter?.images
        ? {
            ...metadata.twitter.images,
            url: new URL(metadata.twitter.images.url, baseUrl).toString(),
          }
        : undefined,
    },
  };
}
