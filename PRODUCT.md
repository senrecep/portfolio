# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
All four audiences are in scope (confirmed 2026-12-20):
- **Recruiters / hiring managers:** scan who Recep is, role, depth, then CV or contact.
- **Blog readers:** arrive on a post from search or an AI answer, read, then continue to other posts.
- **Potential clients / partners:** judge capability from shipped projects before reaching out.
- **Developer community:** come for gists, open-source tools (yontu, ccpulse, tsentials, CSharpEssentials, drover, Pontri) and setups.

## Product Purpose
Personal site of Recep ŞEN (CTO @ Taptoweb, architect of Easyapp.ai; distributed systems and AI agents). It presents his work, writing and tools in 13 languages.
**Primary success action (confirmed):** the visitor explores the projects. Secondary: reading posts, contact, CV.

## Positioning
A working systems engineer who ships many real tools (21 projects, 11 gists, as of 2026-12) and writes long-form about managing systems in the AI-coding era. The volume and recency of shipped work is the proof; no other portfolio can copy this list.

## Operating Context
- Visitors come mostly on mobile, often deep-linked into a blog post from search or an AI engine.
- Content is driven by `content/{lang}/profile.json` (projects, gists, blogPosts, skills, certificates, socialLinks) and `content/blog/{en,tr}/*.md`; other locales fall back.
- Projects carry `year`, `tags`, `imageUrl`, `projectUrl`; there are no internal project or gist detail pages yet.

## Capabilities and Constraints
- Next.js 15 App Router, React 19.2, Tailwind 3, SSG (`force-static`, `generateStaticParams`, `dynamicParams=false`).
- 13 locales under `/{lang}/…`; every user-visible string goes through `lib/i18n/translations.ts` in all locales.
- SEO/GEO layer must survive: metadata, hreflang/canonical, JSON-LD `@id`s, sitemap, `llms.txt`, `llms-full.txt`, `feed.xml`, `.well-known/ai.*`, FAQ schema EN only.
- Performance target: Lighthouse/PageSpeed ~100 on mobile. Content must be server-rendered and visible without JS.
- Analytics (GTM/GA4, Clarity) load only after cookie consent.
- New dependencies and routing changes need the owner's approval.
- Open decision: internal detail pages for projects/gists (routing change).
- Open decision: experience/timeline data does not exist in content; do not invent it.

## Brand Commitments
- Name rendered "Recep ŞEN".
- Undecided: whether the profile photo, the ham-radio callsign "TB1REC", and dark/light theme switching stay (asked, no answer).

## Evidence on Hand
- 21 projects (2022–2026) with images under `public/images/projects/` (7 remote), 11 gists with images under `public/images/gists/`.
- 5 listed internal posts (+1 external, 3 unlisted), covers under `public/images/`.
- 5 skill categories / 21 items, 5 certificates, CV PDF at `/files/cv.pdf`.
- Absent: testimonials, client logos, metrics beyond what project descriptions state. Do not fabricate.

## Product Principles
1. The work is the hero: shipped projects lead, explained in one line each.
2. Everything is readable without JS and quotable by an AI engine.
3. Scale with volume: the structure must stay clear at 2x today's content.
4. Every language is a first-class edition, not a fallback.

## Accessibility & Inclusion
WCAG AA contrast (current site fails on pills, cookie button, code comments, footer link); `prefers-reduced-motion` respected globally; CJK/Cyrillic/Turkish glyph coverage.
