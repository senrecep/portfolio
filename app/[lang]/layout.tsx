import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/Header";
import { ContactMenuWrapper } from "@/components/shared/ContactMenuWrapper";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { defaultLanguage, getLanguageByCode } from "@/lib/i18n/config";
import {
  buildMetadataWithAbsoluteUrls,
  extractKeywordsFromProfile,
} from "@/lib/i18n/metadata-utils";
import { getProfile, getSEOMetadata } from "@/lib/i18n/server-content-loader";
import { translations } from "@/lib/i18n/translations";

// Unknown first segments (/api, /.well-known, scanner junk) must 404, not render with a bogus lang.
export const dynamicParams = false;

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{
    lang: string;
  }>;
}

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  const metadata = await getSEOMetadata(lang);
  const profile = await getProfile(lang);

  const dynamicKeywords = extractKeywordsFromProfile(profile);
  metadata.keywords = [
    ...new Set([...(metadata.keywords || []), ...dynamicKeywords]),
  ];
  const defaultMetadata =
    lang !== defaultLanguage ? await getSEOMetadata(defaultLanguage) : metadata;
  const language = getLanguageByCode(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const result = buildMetadataWithAbsoluteUrls(metadata, siteUrl, {
    url: `${siteUrl}/${lang}`,
    locale: language?.locale,
  });

  if (lang !== defaultLanguage) {
    result.openGraph = {
      ...result.openGraph,
      images: result.openGraph?.images || defaultMetadata.openGraph?.images,
    };
    result.twitter = {
      ...result.twitter,
      images: result.twitter?.images || defaultMetadata.twitter?.images,
    };
  }

  return result;
}

export default async function Layout({ children, params }: LayoutProps) {
  const { lang } = await params;
  const profile = await getProfile(lang);
  const t = translations[lang] ?? translations[defaultLanguage];

  return (
    <>
      <script
        // Root layout sits above [lang] and cannot read params without a routing change, so lang is patched here.
        // Safe: lang is from generateStaticParams(), not user input
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang="${lang}"`,
        }}
      />
      <div className="flex min-h-dvh flex-col">
        <SiteHeader lang={lang} profile={profile} ui={t.ui} />
        {/* Pages own their <main>; this is only the skip-link target. */}
        <div id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </div>
        <Footer
          lang={lang}
          profile={profile}
          ui={t.ui}
          allRightsReserved={t.footer.allRightsReserved}
        />
      </div>
      <ContactMenuWrapper lang={lang} />
      <CookieBanner
        gtmId={process.env.NEXT_PUBLIC_GTM_ID}
        gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
        clarityId={process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID}
        lang={lang}
        labels={{ ...t.ui.cookie, privacyPolicy: t.ui.privacyPolicy }}
      />
    </>
  );
}
