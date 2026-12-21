import { ArrowUpRight, Languages } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCopyLLM } from "@/components/blog/BlogCopyLLM";
import { BlogTableOfContents } from "@/components/blog/BlogTableOfContents";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import {
  getAllBlogSlugs,
  getAvailableLanguagesForSlug,
  getBlogPost,
  getBlogPostResult,
} from "@/lib/blog";
import { formatDate, languageCodes, languages } from "@/lib/i18n/config";
import { getProfileResult } from "@/lib/i18n/server-content-loader";
import { translations } from "@/lib/i18n/translations";
import { extractTocItems } from "@/lib/toc";
import { BlogContent } from "./BlogContent";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamic = "force-static";
export const revalidate = false;

export async function generateStaticParams() {
  return languageCodes.flatMap((lang) => {
    const slugs = getAllBlogSlugs(lang);
    return slugs.map((slug) => ({ lang, slug }));
  });
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = getBlogPost(slug, lang);
  if (!post) return {};

  const canonicalLang = post.lang === "neutral" ? lang : post.lang;
  const canonicalUrl = `${siteUrl}/${canonicalLang}/blog/${slug}`;

  const availableLangs = getAvailableLanguagesForSlug(slug);
  const languageAlternates = Object.fromEntries(
    availableLangs.map((loc) => [loc, `${siteUrl}/${loc}/blog/${slug}`]),
  );

  return {
    title: `${post.title} - Recep Şen`,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author || "Recep Şen" }],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...languageAlternates,
        "x-default": `${siteUrl}/en/blog/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: canonicalUrl,
      siteName: "Recep Şen",
      publishedTime: post.date,
      modifiedTime: post.modifiedDate || post.date,
      authors: [post.author || "Recep Şen"],
      images: post.imageUrl
        ? [
            {
              url: post.imageUrl.startsWith("http")
                ? post.imageUrl
                : `${siteUrl}${post.imageUrl}`,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : [],
      locale: lang,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: "@senrecep0",
      images: post.imageUrl
        ? [
            post.imageUrl.startsWith("http")
              ? post.imageUrl
              : `${siteUrl}${post.imageUrl}`,
          ]
        : [],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const postResult = getBlogPostResult(slug, lang);

  if (!postResult.ok) {
    notFound();
  }

  const post = postResult.value;

  const profileResult = await getProfileResult(lang);
  if (!profileResult.ok) {
    notFound();
  }
  const t = translations[lang];

  const availableLangs = getAvailableLanguagesForSlug(slug);
  const otherLangs = availableLangs.filter((l) => l !== lang);

  const canonicalLang = post.lang === "neutral" ? lang : post.lang;
  const canonicalUrl = `${siteUrl}/${canonicalLang}/blog/${slug}`;

  const tocItems = extractTocItems(post.content);

  const techCategories = [
    "Tutorial",
    "Guide",
    "How-To",
    "Technology",
    "Development",
    "AI",
  ];
  const articleType =
    post.category && techCategories.includes(post.category)
      ? "TechArticle"
      : "Article";

  // Build translation links between language versions
  const otherVersions = availableLangs.filter((l) => l !== lang);
  const translationRefs = otherVersions.map((l) => ({
    "@type": articleType,
    "@id": `${siteUrl}/${l}/blog/${slug}#article`,
    url: `${siteUrl}/${l}/blog/${slug}`,
    inLanguage: l,
  }));

  const isOriginal = lang === "en";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": articleType,
    "@id": `${siteUrl}/${lang}/blog/${slug}#article`,
    headline: post.title,
    description: post.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: post.author || "Recep Şen",
      url: siteUrl,
    },
    datePublished: post.date,
    dateModified: post.modifiedDate || post.date,
    publisher: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Recep Şen",
      url: siteUrl,
    },
    ...(post.imageUrl && {
      image: {
        "@type": "ImageObject",
        url: post.imageUrl.startsWith("http")
          ? post.imageUrl
          : `${siteUrl}${post.imageUrl}`,
        width: 1200,
        height: 630,
      },
    }),
    ...(post.keywords &&
      post.keywords.length > 0 && {
        keywords: post.keywords.join(", "),
      }),
    ...(post.wordCount && { wordCount: post.wordCount }),
    ...(post.category && { articleSection: post.category }),
    inLanguage: lang,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Recep Şen",
      url: siteUrl,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "article > p:first-of-type"],
    },
    ...(isOriginal &&
      translationRefs.length > 0 && {
        workTranslation: translationRefs,
      }),
    ...(!isOriginal && {
      translationOfWork: {
        "@type": articleType,
        "@id": `${siteUrl}/en/blog/${slug}#article`,
        url: `${siteUrl}/en/blog/${slug}`,
        inLanguage: "en",
      },
    }),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/${lang}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/${lang}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema =
    post.faq && post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: [".faq-question"],
          },
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  const profile = profileResult.value;
  const { personalInfo } = profile;
  const updated =
    post.modifiedDate && post.modifiedDate !== post.date
      ? post.modifiedDate
      : null;
  const showToc = tocItems.length >= 3;

  return (
    <>
      <main className="container flex-1 pb-24 pt-8 md:pt-12">
        <div className="mx-auto grid max-w-[66rem] gap-x-16 lg:grid-cols-[minmax(0,46rem)_13rem] lg:justify-between">
          <header className="min-w-0 lg:col-start-1 lg:row-start-1">
            <Breadcrumbs
              label={t.ui.breadcrumb}
              items={[
                { label: t.ui.backHome, href: `/${lang}` },
                { label: t.ui.nav.writing, href: `/${lang}/blog` },
                { label: post.title },
              ]}
            />
            <h1 className="mt-6 text-[clamp(2rem,1.25rem+3vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs text-muted-foreground">
              <span>
                {t.ui.published}{" "}
                <time dateTime={post.date} className="text-foreground">
                  {formatDate(post.date, lang)}
                </time>
              </span>
              {updated && (
                <span>
                  {t.ui.updated}{" "}
                  <time dateTime={updated} className="text-foreground">
                    {formatDate(updated, lang)}
                  </time>
                </span>
              )}
              {post.readingTime && (
                <span className="tabular-nums">
                  {post.readingTime} {t.sections.blog.minRead}
                </span>
              )}
              <BlogCopyLLM
                title={post.title}
                author={post.author || "Recep Şen"}
                publishDate={post.date}
                slug={slug}
                lang={lang}
                content={post.content}
              />
            </div>

            {(otherLangs.length > 0 || post.mediumUrl) && (
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                {otherLangs.length > 0 && (
                  <p className="flex flex-wrap items-center gap-2">
                    <Languages className="size-4" aria-hidden="true" />
                    <span>{t.ui.alsoAvailableIn}</span>
                    {otherLangs.map((l) => (
                      <Link
                        key={l}
                        href={`/${l}/blog/${slug}`}
                        hrefLang={l}
                        lang={l}
                        className="font-medium text-foreground underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        {languages.find((lg) => lg.code === l)?.nativeName ?? l}
                      </Link>
                    ))}
                  </p>
                )}
                {post.mediumUrl && (
                  <a
                    href={post.mediumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    {t.ui.originallyOnMedium}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            <div className="mt-8 rounded-lg border border-line bg-panel p-5 md:p-6">
              <p className="label-mono">{t.ui.tldr}</p>
              <p className="mt-2.5 text-[17px] leading-relaxed text-foreground/85">
                {post.description}
              </p>
            </div>

            {post.imageUrl && (
              <div className="relative mt-8 aspect-[7/4] overflow-hidden rounded-lg border border-line bg-panel">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  priority
                  fetchPriority="high"
                  quality={60}
                  sizes="(max-width: 768px) 100vw, 736px"
                  className="object-cover"
                />
              </div>
            )}
          </header>

          {showToc && (
            <aside className="mt-10 rounded-lg border border-line p-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:border-0 lg:p-0">
              <div className="lg:sticky lg:top-24 lg:pt-14">
                <BlogTableOfContents
                  items={tocItems}
                  title={t.sections.blog.tableOfContents}
                />
              </div>
            </aside>
          )}

          <div className="mt-2 min-w-0 lg:col-start-1 lg:row-start-2">
            <BlogContent content={post.content} lang={lang} />

            {post.faq && post.faq.length > 0 && (
              <section
                aria-labelledby="post-faq"
                className="reveal mt-16 border-t border-line pt-10"
              >
                <h2
                  id="post-faq"
                  className="scroll-mt-28 text-2xl font-semibold tracking-[-0.03em] md:text-[1.75rem]"
                >
                  {t.ui.faq}
                </h2>
                <dl className="mt-4 divide-y divide-line">
                  {post.faq.map((item) => (
                    <div key={item.q} className="py-5">
                      <dt className="faq-question text-[17px] font-medium leading-snug">
                        {item.q}
                      </dt>
                      <dd className="mt-2 leading-relaxed text-muted-foreground">
                        {item.a}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section
              aria-label={t.ui.writtenBy}
              className="reveal mt-16 flex flex-col gap-5 rounded-lg border border-line bg-panel p-6 sm:flex-row"
            >
              <Image
                src={personalInfo.imageUrl}
                alt={personalInfo.name}
                width={72}
                height={72}
                className="size-[72px] shrink-0 rounded-md border border-line object-cover"
              />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">
                  {t.ui.writtenBy}{" "}
                  <Link
                    href={`/${lang}`}
                    className="font-semibold text-foreground hover:underline"
                  >
                    {personalInfo.name}
                  </Link>
                </p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {personalInfo.position} · {personalInfo.company}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">
                  {personalInfo.about}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {profile.socialLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer me"
                        data-track={`Social: ${link.name}`}
                        className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.name}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Security: static build-time JSON escaped by JSON.stringify, no user input */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
