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
