import { ArrowUpRight, Rss } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { getBlogPost, resolveCanonicalBlogUrl } from "@/lib/blog";
import { formatDate, languageCodes } from "@/lib/i18n/config";
import { getProfile } from "@/lib/i18n/server-content-loader";
import { translations } from "@/lib/i18n/translations";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const titleLink =
  "rounded-sm transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-static";
export const revalidate = false;

export function generateStaticParams() {
  return languageCodes.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[lang];

  const languageAlternates = Object.fromEntries(
    languageCodes.map((loc) => [loc, `${siteUrl}/${loc}/blog`]),
  );

  return {
    title: `${t.sections.blog.title} - Recep Şen`,
    description: t.sections.blog.description,
    alternates: {
      canonical: `${siteUrl}/${lang}/blog`,
      languages: {
        ...languageAlternates,
        "x-default": `${siteUrl}/en/blog`,
      },
    },
    openGraph: {
      type: "website",
      title: `${t.sections.blog.title} - Recep Şen`,
      description: t.sections.blog.description,
      url: `${siteUrl}/${lang}/blog`,
      siteName: "Recep Şen",
      locale: lang,
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.sections.blog.title} - Recep Şen`,
      description: t.sections.blog.description,
      creator: "@senrecep0",
    },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { lang } = await params;
  const profile = await getProfile(lang);
  const t = translations[lang];
  const posts = profile.blogPosts ?? [];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: profile.personalInfo.name,
        item: `${siteUrl}/${lang}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.sections.blog.title,
        item: `${siteUrl}/${lang}/blog`,
      },
    ],
  };

  return (
    <main className="container flex-1 pb-24 pt-8 md:pt-12">
      <div className="mx-auto max-w-[66rem]">
        <Breadcrumbs
          label={t.ui.breadcrumb}
          items={[
            { label: t.ui.backHome, href: `/${lang}` },
            { label: t.ui.nav.writing },
          ]}
        />
        <header className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b border-line pb-8 md:pb-10">
          <div className="max-w-2xl">
            <h1 className="text-[clamp(2.5rem,1.5rem+4vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              {t.sections.blog.title}
            </h1>
            {t.sections.blog.description && (
              <p className="mt-4 text-lg text-muted-foreground">
                {t.sections.blog.description}
              </p>
            )}
          </div>
          <a
            href="/feed.xml"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-line px-3 font-mono text-xs text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground"
          >
            <Rss className="size-3.5" aria-hidden="true" />
            {t.ui.rss}
          </a>
        </header>

        <ol className="divide-y divide-line">
          {posts.map((post) => {
            const internalUrl = post.slug
              ? resolveCanonicalBlogUrl(post.slug, lang)
              : null;
            const meta = post.slug ? getBlogPost(post.slug, lang) : null;
            const tags = meta?.keywords?.slice(0, 3) ?? [];

            return (
              <li key={post.slug || post.title} className="reveal">
                <article className="group relative grid gap-x-10 gap-y-3 py-8 md:grid-cols-[8.5rem_minmax(0,1fr)_12rem] md:py-10">
                  <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground md:flex-col md:items-start md:gap-1.5 md:pt-1.5">
                    <time dateTime={post.date} className="text-foreground/80">
                      {formatDate(post.date, lang)}
                    </time>
                    {meta?.readingTime && (
                      <span className="tabular-nums">
                        {meta.readingTime} {t.sections.blog.minRead}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-xl font-semibold leading-snug tracking-[-0.02em] md:text-2xl">
                      {internalUrl ? (
                        <Link href={internalUrl} className={titleLink}>
                          {post.title}
                        </Link>
                      ) : post.blogUrl ? (
                        <a
                          href={post.blogUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={titleLink}
                        >
                          {post.title}
                          <ArrowUpRight
                            className="ml-1 inline size-4 align-baseline text-muted-foreground"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        post.title
                      )}
                    </h2>
                    <p className="mt-2.5 line-clamp-3 max-w-[62ch] leading-relaxed text-muted-foreground">
                      {post.description}
                    </p>
                    {tags.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {post.imageUrl && (
                    <div className="relative hidden aspect-[7/4] overflow-hidden rounded-md border border-line bg-panel md:block md:self-start">
                      <Image
                        src={post.imageUrl}
                        alt=""
                        fill
                        sizes="192px"
                        className="object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Security: static build-time JSON escaped by JSON.stringify, no user input */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </main>
  );
}
