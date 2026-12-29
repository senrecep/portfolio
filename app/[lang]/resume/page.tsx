import { ArrowUpRight, FileText } from "lucide-react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CVDownloadButton } from "@/components/shared/CVDownloadButton";
import { languageCodes } from "@/lib/i18n/config";
import {
  buildMetadataWithAbsoluteUrls,
  extractSkillTerms,
} from "@/lib/i18n/metadata-utils";
import { getProfile, getSEOMetadata } from "@/lib/i18n/server-content-loader";
import { translations } from "@/lib/i18n/translations";

// Resume page JSON-LD: BreadcrumbList + DigitalDocument schemas
// Safe: all data from static build-time JSON files, escaped via JSON.stringify
function ResumeJsonLd({
  name,
  siteUrl,
  lang,
}: {
  name: string;
  siteUrl: string;
  lang: string;
}) {
  const langUrl = `${siteUrl}/${lang}`;
  const resumeUrl = `${langUrl}/resume`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name, item: langUrl },
        { "@type": "ListItem", position: 2, name: "Resume", item: resumeUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "DigitalDocument",
      name: `${name} - Resume / CV`,
      url: resumeUrl,
      encodingFormat: "application/pdf",
      about: { "@id": `${siteUrl}/#person` },
    },
  ];

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

// Force static page generation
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
  const profile = await getProfile(lang);

  const metadata = await getSEOMetadata(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { name, position, company } = profile.personalInfo;

  const title = `${name} - ${t.sections.about.resume}`;
  const topSkills = (profile.skills ?? []).flatMap((category) =>
    (typeof category === "string" ? [category] : category.items)
      .slice(0, 2)
      .map((item) => extractSkillTerms([item])[0]),
  );
  const description = `${name}, ${position}, ${company}: ${topSkills.join(", ")}`;

  return buildMetadataWithAbsoluteUrls(
    {
      ...metadata,
      title,
      description,
      openGraph: { ...metadata.openGraph, title, description },
    },
    siteUrl,
    { url: `${siteUrl}/${lang}/resume`, locale: lang, path: "/resume" },
  );
}

export default async function ResumePage({ params }: PageProps) {
  const { lang } = await params;
  const profile = await getProfile(lang);
  const t = translations[lang];

  // Default to CV if available, otherwise empty string (should handle empty case gracefully)
  const cvUrl = profile.personalInfo.cv?.url || "";

  if (!cvUrl) {
    return (
      <main className="container flex flex-1 items-center justify-center py-24">
        <p className="text-muted-foreground">{t.ui.resumeNotFound}</p>
      </main>
    );
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { name, position, company, about } = profile.personalInfo;
  const fileName = profile.personalInfo.cv?.fileName || "cv.pdf";
  const skillGroups = (profile.skills ?? []).map((group) =>
    typeof group === "string"
      ? { name: group, items: "" }
      : {
          name: group.name,
          items: group.items.join(", "),
        },
  );
  const counts = [
    { label: t.ui.summary.projects, value: profile.projects?.length ?? 0 },
    { label: t.ui.summary.gists, value: profile.gists?.length ?? 0 },
    { label: t.ui.summary.posts, value: profile.blogPosts?.length ?? 0 },
    {
      label: t.ui.summary.certificates,
      value: profile.certificates?.length ?? 0,
    },
  ].filter((c) => c.value > 0);

  return (
    <>
      <ResumeJsonLd name={name} siteUrl={siteUrl} lang={lang} />
      <main className="container flex-1 pb-24 pt-8 md:pt-12">
        <div className="mx-auto max-w-[72rem]">
          <Breadcrumbs
            label={t.ui.breadcrumb}
            items={[
              { label: t.ui.backHome, href: `/${lang}` },
              { label: t.sections.about.resume },
            ]}
          />
          <header className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-line pb-8 md:pb-10">
            <div>
              <h1 className="text-[clamp(2.5rem,1.5rem+4vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                {t.sections.about.resume}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                <span className="text-foreground">{name}</span> · {position},{" "}
                {company}
              </p>
            </div>
            <CVDownloadButton
              url={cvUrl}
              fileName={fileName}
              label={t.actions.downloadPDF}
              language={lang}
              className="h-11 border-transparent bg-accent px-5 text-accent-foreground hover:border-transparent hover:bg-accent/90"
            />
          </header>

          <div className="mt-10 grid gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-12">
            <section aria-labelledby="resume-summary" className="min-w-0">
              <h2
                id="resume-summary"
                className="text-xl font-semibold tracking-[-0.02em]"
              >
                {t.ui.atAGlance}
              </h2>
              <dl className="mt-5 divide-y divide-line border-y border-line text-[15px]">
                <div className="py-4">
                  <dt className="label-mono">{t.ui.summary.role}</dt>
                  <dd className="mt-1.5">
                    {position} · {company}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="label-mono">{t.ui.focus}</dt>
                  <dd className="mt-1.5 leading-relaxed text-foreground/85">
                    {about}
                  </dd>
                </div>
                {skillGroups.length > 0 && (
                  <div className="py-4">
                    <dt className="label-mono">{t.sections.about.skills}</dt>
                    <dd className="mt-1.5">
                      <ul className="space-y-2.5">
                        {skillGroups.map((group) => (
                          <li key={group.name} className="leading-snug">
                            <span className="font-medium">{group.name}</span>
                            {group.items && (
                              <span className="block text-sm text-muted-foreground">
                                {group.items}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {(profile.certificates?.length ?? 0) > 0 && (
                  <div className="py-4">
                    <dt className="label-mono">
                      {t.sections.certificates.title}
                    </dt>
                    <dd className="mt-1.5">
                      <ul className="space-y-2">
                        {profile.certificates?.map((cert) => (
                          <li key={cert.title} className="leading-snug">
                            {cert.title}
                            <span className="block text-sm text-muted-foreground">
                              {cert.issuer}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {counts.length > 0 && (
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 py-4">
                    {counts.map((c) => (
                      <div key={c.label}>
                        <dt className="label-mono">{c.label}</dt>
                        <dd className="mt-1 font-mono text-lg tabular-nums">
                          {c.value}
                        </dd>
                      </div>
                    ))}
                  </div>
                )}
              </dl>
            </section>

            <section
              aria-label={t.sections.about.resume}
              className="min-w-0 self-start overflow-hidden rounded-lg border border-line bg-panel lg:sticky lg:top-20"
            >
              <div className="flex h-11 items-center justify-between gap-4 border-b border-line pl-4 pr-1.5">
                <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-muted-foreground">
                  <FileText className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{fileName}</span>
                </span>
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-panel-2 hover:text-foreground"
                >
                  {t.ui.openPdf}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
              {/* Mobile browsers render PDFs in iframes poorly (blank on Android), so phones get the link only. */}
              <iframe
                src={cvUrl}
                title={`${name} — ${t.sections.about.resume}`}
                loading="lazy"
                className="hidden h-[min(82vh,1100px)] min-h-[640px] w-full bg-white md:block"
              />
              <div className="flex flex-col items-start gap-4 p-5 md:hidden">
                <p className="text-sm text-muted-foreground">
                  {name} · {position}
                </p>
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-line-strong px-4 text-sm font-medium transition-colors hover:bg-panel-2"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  {t.ui.openPdf}
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
