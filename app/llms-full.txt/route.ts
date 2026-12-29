import profile from "@/content/en/profile.json";
import { getAllBlogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const {
    personalInfo,
    skills,
    projects,
    blogPosts,
    certificates,
    socialLinks,
  } = profile;

  const skillsSection = (Array.isArray(skills) ? skills : [])
    .map((category) => {
      if (
        typeof category === "object" &&
        "name" in category &&
        "items" in category
      ) {
        const items = category.items.map((item) => `  - ${item}`).join("\n");
        return `### ${category.name}\n${items}`;
      }
      return "";
    })
    .filter(Boolean)
    .join("\n\n");

  const projectsSection = projects
    .map((p) => {
      const tags = p.tags ? `\n  Tags: ${p.tags.join(", ")}` : "";
      return `### ${p.title} (${p.year})${p.projectUrl ? `\n- URL: ${p.projectUrl}` : ""}\n- Description: ${p.description}${tags}`;
    })
    .join("\n\n");

  const localPosts = getAllBlogPosts("en");
  const localSlugs = new Set(localPosts.map((p) => p.slug));
  const profileSlugs = new Set(
    blogPosts.map((b) => (b as { slug?: string }).slug).filter(Boolean),
  );

  const blogSection = [
    ...blogPosts.map((b) => {
      const date = b.date ? ` (${b.date})` : "";
      const slug = (b as { slug?: string }).slug;
      const url =
        slug && localSlugs.has(slug) ? `${siteUrl}/en/blog/${slug}` : b.blogUrl;
      return `### ${b.title}${date}\n- URL: ${url}\n- Summary: ${b.description}`;
    }),
    ...localPosts
      .filter((p) => !profileSlugs.has(p.slug))
      .map((p) => {
        const date = p.date ? ` (${p.date})` : "";
        return `### ${p.title}${date}\n- URL: ${siteUrl}/en/blog/${p.slug}\n- Summary: ${p.description}`;
      }),
  ].join("\n\n");

  const certificatesSection = certificates
    .map((c) => {
      const credUrl = c.credentialUrl
        ? `\n  - Credential URL: ${c.credentialUrl}`
        : "";
      const credId =
        "credentialId" in c && c.credentialId
          ? `\n  - Credential ID: ${c.credentialId}`
          : "";
      return `- ${c.title} - ${c.issuer} (${c.issueDate})${credId}${credUrl}`;
    })
    .join("\n");

  const socialSection = socialLinks
    .map((s) => `- [${s.name}](${s.url})`)
    .join("\n");

  const content = `# ${personalInfo.name} - Comprehensive AI Context Profile

> This document provides deep context for AI models about Recep Şen's professional background,
> technical expertise, work history, projects, and publications.
> For a summary version, see: ${siteUrl}/llms.txt

## Professional Summary

${personalInfo.about}

Recep Şen is a backend-focused full-stack software engineer and CTO at Taptoweb, the company behind
Easyapp.ai, a no-code app builder with 250,000+ users. He joined in 2022 as the first engineer,
designed and built the platform, and grew to CTO while mentoring the team.

He maintains several open-source projects, including the CSharpEssentials library, whose packages
have passed 200,000 downloads on NuGet. He writes about AI-assisted development, including guides
on Claude Code.

## Work History

### Taptoweb (Easyapp.ai), June 2022 - Present
CTO (February 2026 - Present), Technical Lead (October 2024 - February 2026), Software Engineer (June 2022 - October 2024)
- Designed and built the whole platform: 25 event-driven .NET microservices (ASP.NET Core, DDD, CQRS) on Google Cloud Run, 3 Go services and 5 Cloud Functions
- Set up the data layer: PostgreSQL on Cloud SQL with a database per service, a RabbitMQ cluster, and MongoDB, Redis and Elasticsearch on GKE
- Shipped the AI app builder: a business description becomes a ready app in a median of 16 s (simple) to 60 s (full)
- Reused 85% of images instead of generating new ones by matching requests to past images with pgvector
- Cut the slowest app editor queries in PostgreSQL and Entity Framework Core from 5.5 s to under 100 ms
- Developed the React Native and TypeScript white-label app: one codebase runs all customer apps on iOS, Android and web
- Integrated subscriptions (RevenueCat, Adapty) and payments (Stripe, iyzico, PayTR)
- Automated one-click publishing of customer apps with CircleCI and Fastlane
- Led the engineering team: roadmap and sprint planning, code review, mentoring and coding standards

### Petroteks, December 2019 - April 2021
- Software Engineer (contract, part-time while studying): .NET Core web applications

## Education

- Bachelor of Science in Software Engineering, Manisa Celal Bayar University (2019 - 2023)

## Skills Inventory

${skillsSection}

## NuGet Packages

- **CSharpEssentials**: C# library implementing the Result Pattern, Any Pattern, and Maybe Pattern
  - 200,000+ total downloads across 27+ NuGet packages
  - URL: https://www.nuget.org/profiles/recepsen
- **Aspire Microservice Starter Template**: Production-ready .NET Aspire orchestration starter
  - URL: https://github.com/senrecep/Aspire

## Projects

${projectsSection}

## Blog Posts & Publications

${blogSection}

## Certificates & Credentials

${certificatesSection}

## Pages

- [Portfolio](${siteUrl}/en): Homepage with skills, projects, and blog posts
- [Resume](${siteUrl}/en/resume): Full CV and work experience
- [CV PDF](${siteUrl}${personalInfo.cv.url}): Downloadable resume

## Contact Information

- Email: ${personalInfo.email}
- Amateur Radio Callsign: ${personalInfo.callsign}
${socialSection}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
