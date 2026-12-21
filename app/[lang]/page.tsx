import type { Metadata } from "next";
import { Blog } from "@/components/sections/Blog";
import { Certificates } from "@/components/sections/Certificates";
import { Gists } from "@/components/sections/Gists";
import { Hero } from "@/components/sections/Hero";
import { PostsTicker } from "@/components/sections/PostsTicker";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { JsonLd } from "@/components/shared/JsonLd";
import { languageCodes } from "@/lib/i18n/config";
import {
  buildMetadataWithAbsoluteUrls,
  extractKeywordsFromProfile,
} from "@/lib/i18n/metadata-utils";
import { getProfile, getSEOMetadata } from "@/lib/i18n/server-content-loader";
import { translations } from "@/lib/i18n/translations";

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

// Force static page generation
export const dynamic = "force-static";
export const revalidate = false;

// Generate static pages for all supported languages
export function generateStaticParams() {
  return languageCodes.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const metadata = await getSEOMetadata(lang);
  const profile = await getProfile(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const dynamicKeywords = extractKeywordsFromProfile(profile);
  metadata.keywords = [
    ...new Set([...(metadata.keywords || []), ...dynamicKeywords]),
  ];

  return buildMetadataWithAbsoluteUrls(metadata, siteUrl, {
    url: `${siteUrl}/${lang}`,
    locale: lang,
  });
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  const profile = await getProfile(lang);
  const metadata = await getSEOMetadata(lang);
  const t = translations[lang];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const posts = profile.blogPosts ?? [];

  return (
    <>
      <JsonLd
        profile={profile}
        siteUrl={siteUrl}
        siteName={metadata.openGraph?.siteName || metadata.title || "Portfolio"}
        lang={lang}
      />
      <main>
        <Hero lang={lang} profile={profile} ui={t.ui} />
        <PostsTicker posts={posts} lang={lang} title={t.ui.latestPosts} />
        <Projects projects={profile.projects ?? []} ui={t.ui} />
        <Blog
          posts={posts}
          lang={lang}
          title={t.ui.nav.writing}
          viewAll={t.ui.viewAll}
        />
        <Gists gists={profile.gists ?? []} title={t.sections.gists.title} />
        <Skills
          skills={profile.skills ?? []}
          translations={{ title: t.sections.about.skills }}
        />
        <Certificates
          certificates={profile.certificates ?? []}
          translations={{
            title: t.sections.certificates.title,
            viewCredential: t.sections.certificates.viewCredential,
          }}
        />
      </main>
    </>
  );
}
