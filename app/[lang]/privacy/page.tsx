import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { getLocaleByLanguage, languageCodes } from "@/lib/i18n/config";
import { buildMetadataWithAbsoluteUrls } from "@/lib/i18n/metadata-utils";
import { getProfile, getSEOMetadata } from "@/lib/i18n/server-content-loader";
import { translations } from "@/lib/i18n/translations";

// Safe: all data from static build-time JSON files, escaped via JSON.stringify
function PrivacyJsonLd({
  name,
  siteUrl,
  lang,
}: {
  name: string;
  siteUrl: string;
  lang: string;
}) {
  const langUrl = `${siteUrl}/${lang}`;
  const privacyUrl = `${langUrl}/privacy`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name, item: langUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: privacyUrl,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

export const dynamic = "force-static";
export const revalidate = false;

export function generateStaticParams() {
  return languageCodes.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const profile = await getProfile(lang);

  const metadata = await getSEOMetadata(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const title = `Privacy Policy - ${profile.personalInfo.name}`;
  const description = `Privacy policy for ${profile.personalInfo.name}'s personal portfolio website.`;

  return {
    ...buildMetadataWithAbsoluteUrls(
      {
        ...metadata,
        title,
        description,
        openGraph: { ...metadata.openGraph, title, description },
      },
      siteUrl,
      { url: `${siteUrl}/${lang}/privacy`, locale: lang, path: "/privacy" },
    ),
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { lang } = await params;
  const profile = await getProfile(lang);
  const t = translations[lang];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const lastUpdated = "2026-03";

  return (
    <>
      <PrivacyJsonLd
        name={profile.personalInfo.name}
        siteUrl={siteUrl}
        lang={lang}
      />
      <main className="container flex-1 pb-24 pt-8 md:pt-12">
        <div className="mx-auto max-w-[46rem]">
          <Breadcrumbs
            label={t.ui.breadcrumb}
            items={[
              { label: t.ui.backHome, href: `/${lang}` },
              { label: t.ui.privacyPolicy },
            ]}
          />
          <h1 className="mt-6 text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
            {t.ui.privacyPolicy}
          </h1>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            {t.ui.updated}{" "}
            <time dateTime={lastUpdated} className="text-foreground">
              {new Intl.DateTimeFormat(getLocaleByLanguage(lang), {
                month: "long",
                year: "numeric",
              }).format(new Date(`${lastUpdated}-01T12:00:00`))}
            </time>
          </p>

          <div
            lang="en"
            className="prose prose-system mt-10 max-w-none border-t border-line pt-2"
          >
            <section>
              <h2>1. Introduction</h2>
              <p>
                This privacy policy explains how {profile.personalInfo.name}{" "}
                (&quot;I&quot;, &quot;me&quot;, or &quot;my&quot;) collects,
                uses, and protects information when you visit this personal
                portfolio website at {siteUrl.replace(/^https?:\/\//, "")}.
              </p>
            </section>

            <section>
              <h2>2. Information I Collect</h2>
              <p>
                This website does not collect any personally identifiable
                information directly. However, the following third-party
                services may collect data:
              </p>
              <ul>
                <li>
                  <strong>Google Analytics / Google Tag Manager:</strong>{" "}
                  Collects anonymized usage data (page views, session duration,
                  referral source) to help me understand how visitors use the
                  site.
                </li>
                <li>
                  <strong>Microsoft Clarity:</strong> Collects anonymized
                  heatmap and session replay data to improve user experience.
                </li>
              </ul>
            </section>

            <section>
              <h2>3. Cookies</h2>
              <p>
                Third-party analytics services listed above may set cookies.
                These cookies are used solely for analytics purposes and do not
                identify you personally. You can disable cookies through your
                browser settings.
              </p>
            </section>

            <section>
              <h2>4. Data Sharing</h2>
              <p>
                I do not sell, trade, or transfer your personal data to third
                parties. Analytics data collected by Google and Microsoft is
                subject to their respective privacy policies.
              </p>
            </section>

            <section>
              <h2>5. External Links</h2>
              <p>
                This website contains links to external sites (GitHub, LinkedIn,
                Medium, etc.). I am not responsible for the privacy practices of
                those sites.
              </p>
            </section>

            <section>
              <h2>6. Contact</h2>
              <p>
                If you have questions about this privacy policy, you can reach
                me at:{" "}
                <a
                  href={`mailto:${profile.personalInfo.email}`}
                  className="font-medium"
                >
                  {profile.personalInfo.email}
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
