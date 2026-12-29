# Scratchpad - External Memory

> This file persists information between Claude Code sessions.
> Read this at the start of each session. Update when making important decisions.

## Current Task

[No active task]

## Key Decisions Made

| Decision | Why | Date |
|----------|-----|------|
| Next.js 15 App Router | Better Server Components, improved performance | Initial |
| Biome over ESLint+Prettier | Single tool, faster execution | Initial |
| next-intl for i18n | Best App Router support, type-safe | Initial |
| 12 languages | Global audience coverage | Initial |

## Architecture Notes

### Routing
- `[lang]` dynamic segment for all pages
- Middleware handles locale detection and redirects
- Fallback to English for unsupported locales

### Content Structure
- JSON files in `content/{lang}/`
- Server-side loading via `lib/i18n/server-content-loader.ts`
- Type-safe content access

### Components
- Shadcn UI for base components
- Custom sections in `components/sections/`
- Shared utilities in `components/shared/`

## Files Modified Recently

[Track modified files here during sessions]

## Notes for Next Session

[Add important context for future sessions]

---

## Session Log

### Session Template
```
### YYYY-MM-DD - [Topic]
**Goal**: What was being worked on
**Outcome**: What was achieved
**Notes**: Important observations
```

## 2026-10-19 · Blog: stop-writing-code-start-managing-systems (EN+TR)
- Thesis update: prompt layer shrinks, verification layer grows. §2 rules → hooks, §5 six permission modes (Auto), §6 30+ hook events, §7 agent value = isolation/tool limits/model, §8 main-thread routing (/btw, background, worktree), §9 four tiers + effort, §10 Opus/Gemini, §12 rule pruning, Do/Don't, Conclusion, new FAQ.
- Unused `.claude/hooks/block-dangerous-git.sh` deleted (never wired). Not committed.
- Review pass (same day): advisor routing (Sonnet + `/advisor opus` + Haiku Explore override), 40% rule → "stale context" (1M window), code-reviewer → Opus, Fable = pricier not stronger, HUD = OMC statusline, prompt caching note, new §9 "Measure It Instead of Guessing" (OTEL gist), closer links both gists (model-advisor 5e5c2c31…, OTEL f738db9f…). §10 "Why Does It Matter?" removed. EN/TR mirrored (70 headings each), build OK. Not committed.
- Humanize pass (same day): section-by-section EN/TR rewrite removing "not X but Y", colon reveals, aphorism closers, "Few things..." templates; section subtitles renamed EN/TR (TR §13 meaning fix "Hatalar Katlanarak Birikir"). Cold Opus review applied (TR calques: orkestre, kendinizi kontrol, user'ın). Numbers/URLs/code/Section refs unchanged, 70 headings, build OK. Backups in session scratchpad. Not committed.

- 2026-11-03: prompt-audit — .claude/CLAUDE.md talimat dosyalari guncellendi (uncommitted). Detay: /private/tmp/claude-501/-Users-recepsen-Documents-projects/01d2dc83-eb76-4272-bdea-e6b764f70258/scratchpad/apply/SUMMARY.md
- 2026-12-20: blog — 3 yazi unlisted (frontmatter unlisted:true + profile.json kayitlari silindi; sitemapte kaliyor). Yeni amiral yazi after-code-got-cheap EN+TR (yontu/yontu-english gecisli), kapak Vertex gemini-2.5-flash-image, 13 profile.json girisi. Eski control-layer taslagi repodan cikarildi. Build gecti; uncommitted.
- 2026-12-20: after-code-got-cheap EN+TR "Making Is Easy" bölümüne Elad Gil (AI 10X in 2027) atıflı 2 paragraf eklendi; build yeşil, commit yok.
- 2026-12-20: site denetimi fix: JSON-LD telefon/SearchAction kaldırıldı, profile.json tarihleri 13 dilde ISO, formatDate yerel parse, profile preload kaldırıldı, Projects bloglardan önce, hero e-posta/LinkedIn/GitHub, FAQ CTO zamanı; build yeşil, commit yok.

## 2026-12-20: after-code-got-cheap restructure
- EN/TR rewritten to Milan-style hierarchy: 7 H2 / 10 H3, 6 SVG figures (public/images/after-code-got-cheap/*-{en,tr}.svg), 4 tables, In short block, 13-item checklist.
- Body: EN ~4,700 words, TR ~3,750. yontu/yontu-english lint 0 error 0 warning. Build OK, anchors OK, 390px figures readable.
- Generator: scratchpad blog2/figs/gen.mjs (temporary). Originals: scratchpad blog2/orig-{en,tr}.md. Not committed.

## 2026-12-20 Gists
- Gists bölümü: 11 gist (claude-code-setup, model-advisor, tailnet, mailu-self-hosted, uuidv7-go, rag, scraping, otel-aspire, ui-library-picker, pi-agent, veo-json). İkonlar public/images/gists/*.webp (256px).
- GitHub'da 9 eski gist silindi (eski Mailu ccdb2e6a dahil); yedek ~/Documents/projects/recep/gist-backup-2026-12-20/.
- Mailu runbook gist f23017f8 (secret): setup.sh değerleri sorar, AGENTS.md, IP yok.
- middleware matcher icons/ hariç tutuyor (lottie 404 fix).
- Commit edilmedi.

## 2026-12-23 · Analytics: Clarity + GA4 fixed (d032b67, c9ee41d)
- Clarity showed 0 sessions because the CSP in `middleware.ts` only allowed `www.clarity.ms`; the tag loads from `scripts.clarity.ms` and posts to `<x>.clarity.ms/collect`. Now `https://*.clarity.ms`.
- GA4 had not loaded since `a10da7a` (2026-02-15); the GTM container had no GA4 tag. GA4 now loads from `CookieBanner` after consent. Do not add a GA4 tag in GTM too, it would double count.
- Everything loads only after Accept. Clarity `consentv2` = analytics granted, ads denied, to match the banner and privacy text.
- `trackEvent` (`lib/analytics.ts`) sends to GA4 and Clarity. Events: `contact_click` (email/whatsapp), `content_copy` (llm/link/code), `external_link_click`, `cv_download`.
- GA panel (property `senrecep.com` 476713141) set on 2026-12-23: event data retention 14 months, key events `cv_download` + `contact_click`, event-scoped dimension "Event label" (`event_label`), Search Console link to the `senrecep.com` domain property. Clarity-GA integration was already connected.
- The duplicate Clarity tag was removed from GTM (version 4, live). The container is now empty; the site loads Clarity itself. Version 3 has the old tag if it is ever needed.
- Search Console reports already show in the GA menu.

## 2026-12-29 · Blog pass, cards, skills, SEO/GEO
- All EN/TR posts edited with yontu / yontu-english and compared with their older versions; drift repaired mainly in `stop-writing-code…` and `production-grade…`. Lost line breaks in the code blocks of `production-grade…` restored.
- Cards in 13 locales: playreel, Samyeli, two gists (safer skill installs, cloudflare-product-picker), GeaStack counts, yontu text.
- Skills in `profile.json` follow the CV: 5 groups, plain string items. FAQ answer, `llms.txt`, `llms-full.txt` and `knowsAbout` are generated from them.
- `/resume` and `/privacy` had a canonical like `/tr-TR` (does not exist); fixed with the `path` option of `buildMetadataWithAbsoluteUrls`.
- `unlisted: true` posts are now left out of the sitemap too (their URLs still work).
- `public/files/cv.pdf` is the 2026-12-07 CV.
- OG banners: open `/og-preview`, screenshot `#og-banner` per language, `cwebp -q 90`. Redo them when title or `about` changes.
