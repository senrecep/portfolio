import { projectAnchor } from "@/components/system-map/layers";
import enProfile from "@/content/en/profile.json";
import { getAllBlogSlugs } from "@/lib/blog";
import type { Profile } from "@/lib/i18n/content-loader";
import { extractSkillTerms } from "@/lib/i18n/metadata-utils";
import { translations } from "@/lib/i18n/translations";

interface JsonLdProps {
  profile: Profile;
  siteUrl: string;
  siteName: string;
  lang: string;
}

// The FAQ is English on every locale, so its skill list comes from the English profile.
const skillsAnswer = enProfile.skills
  .map((category) => `${category.name}: ${category.items.join(", ")}.`)
  .join(" ");

// Safe: All data comes from static JSON profile files at build time, not user input.
// JSON.stringify also escapes any special characters, preventing injection.

export function JsonLd({ profile, siteUrl, siteName, lang }: JsonLdProps) {
  const {
    personalInfo,
    socialLinks,
    skills,
    certificates,
    blogPosts,
    projects,
  } = profile;

  const langUrl = `${siteUrl}/${lang}`;
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;

  const skillNames = extractSkillTerms(skills);

  const sameAs = socialLinks?.map((link) => link.url) || [];

  const hasCredential =
    certificates && certificates.length > 0
      ? certificates.map((cert) => ({
          "@type": "EducationalOccupationalCredential" as const,
          name: cert.title,
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization" as const,
            name: cert.issuer,
          },
          ...(cert.credentialUrl ? { url: cert.credentialUrl } : {}),
        }))
      : undefined;

  const imageUrl = personalInfo.imageUrl.startsWith("/")
    ? `${siteUrl}${personalInfo.imageUrl}`
    : personalInfo.imageUrl;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: personalInfo.name,
    jobTitle: personalInfo.position,
    worksFor: personalInfo.company
      ? {
          "@type": "Organization",
          name: personalInfo.company,
          ...(personalInfo.companyUrl ? { url: personalInfo.companyUrl } : {}),
        }
      : undefined,
    description: personalInfo.about,
    url: langUrl,
    image: imageUrl,
    email: personalInfo.email || undefined,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
    knowsAbout: skillNames.length > 0 ? skillNames : undefined,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Manisa Celal Bayar University",
    },
    hasCredential,
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    name: siteName,
    url: langUrl,
    dateCreated: "2025-01-01",
    dateModified: new Date().toISOString().split("T")[0],
    mainEntity: { "@id": personId },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".hero-title", ".hero-description"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteName,
    url: siteUrl,
    inLanguage: lang,
    author: { "@id": personId },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What technologies does Recep Şen specialize in?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Recep Şen is a backend-focused full-stack engineer who works mainly with C#/.NET microservices, PostgreSQL, RabbitMQ, React Native, Go and Google Cloud. ${skillsAnswer}`,
        },
      },
      {
        "@type": "Question",
        name: "What is the scale of the Easyapp platform that Recep Şen built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Easyapp.ai is a no-code app builder that has reached 250,000+ users: small businesses and creators use AI to make iOS, Android and web apps. Recep Şen joined as its first engineer in 2022 and designed and built the whole platform: 25 event-driven .NET microservices on Google Cloud Run, 3 Go services and 5 Cloud Functions, with PostgreSQL on Cloud SQL, a RabbitMQ cluster, and MongoDB, Redis and Elasticsearch on GKE. The AI app builder turns a business description into a ready app in a median of 16 seconds (simple) to 60 seconds (full).",
        },
      },
      {
        "@type": "Question",
        name: "What open-source projects has Recep Şen built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "CSharpEssentials is a set of 27+ .NET NuGet packages with over 200,000 total downloads, covering the Result, Any and Maybe patterns. tsentials is a TypeScript library with Result and Maybe types and Domain-Driven Design building blocks. Recep Şen also maintains an Aspire Microservice Starter Template for .NET and an MIT-licensed Next.js portfolio template. The code is on GitHub at github.com/senrecep.",
        },
      },
      {
        "@type": "Question",
        name: "Where does Recep Şen work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Recep Şen is CTO at Taptoweb, the company behind the no-code app builder Easyapp.ai. He joined in June 2022 as a Software Engineer, became Technical Lead in October 2024 and CTO in February 2026. He leads the engineering team: roadmap and sprint planning, code review, mentoring and coding standards.",
        },
      },
      {
        "@type": "Question",
        name: "What is Recep Şen's background in AI development?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Recep Şen built the AI app builder in Easyapp.ai, which turns a business description into a ready app with pages, content and images. It runs as queued jobs and reuses 85% of images by matching requests to past ones with pgvector. He integrates LLMs from OpenAI and Gemini, uses Claude Code with hooks and subagents for development, and writes about AI-assisted development on his blog.",
        },
      },
    ],
  };

  const portfolioProject = projects?.find((p) => p.featured === true);

  const softwareAppSchema = portfolioProject
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: portfolioProject.title,
        description: portfolioProject.description,
        url: portfolioProject.projectUrl,
        codeRepository: portfolioProject.projectUrl,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        author: { "@id": personId },
        license: "https://opensource.org/licenses/MIT",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      }
    : null;

  const localBlogSlugs = new Set(getAllBlogSlugs());

  const blogListSchema =
    blogPosts && blogPosts.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: blogPosts.map((post, index) => {
            const postUrl =
              post.slug && localBlogSlugs.has(post.slug)
                ? `${siteUrl}/${lang}/blog/${post.slug}`
                : post.blogUrl || "";
            const postImage = post.imageUrl
              ? post.imageUrl.startsWith("http")
                ? post.imageUrl
                : `${siteUrl}${post.imageUrl}`
              : undefined;
            return {
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "BlogPosting",
                headline: post.title,
                description: post.description || "",
                url: postUrl,
                ...(post.date ? { datePublished: post.date } : {}),
                author: {
                  "@type": "Person",
                  "@id": personId,
                  name: personalInfo.name,
                },
                ...(postImage ? { image: postImage } : {}),
                inLanguage: lang,
                isPartOf: { "@type": "WebSite", "@id": websiteId },
              },
            };
          }),
        }
      : null;

  const absolute = (url: string): string =>
    url.startsWith("http") ? url : `${siteUrl}${url}`;

  const projectListSchema =
    projects && projects.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${langUrl}#work`,
          name: (translations[lang] ?? translations.en).ui.nav.work,
          itemListElement: projects.map((project, index) => {
            const isRepo = project.projectUrl?.includes("github.com") ?? false;
            const url = project.projectUrl
              ? absolute(project.projectUrl)
              : `${langUrl}#${projectAnchor(project.title)}`;
            return {
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": isRepo ? "SoftwareSourceCode" : "CreativeWork",
                name: project.title,
                description: project.description,
                url,
                ...(isRepo ? { codeRepository: url } : {}),
                ...(project.year ? { dateCreated: project.year } : {}),
                ...(project.imageUrl
                  ? { image: absolute(project.imageUrl) }
                  : {}),
                keywords: project.tags.join(", "),
                author: { "@id": personId },
              },
            };
          }),
        }
      : null;

  const schemas = [
    personSchema,
    profilePageSchema,
    websiteSchema,
    faqSchema,
    ...(softwareAppSchema ? [softwareAppSchema] : []),
    ...(blogListSchema ? [blogListSchema] : []),
    ...(projectListSchema ? [projectListSchema] : []),
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`${schema["@type"]}-${index}`}
          type="application/ld+json"
          // Safe: content from static build-time JSON, escaped by JSON.stringify
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  );
}
