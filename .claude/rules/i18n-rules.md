# i18n Rules (custom `lib/i18n`)

## Supported Languages (13)
All translations must be maintained for all supported locales (`lib/i18n/config.ts`).

## Patterns
- Server: load content via `lib/i18n/server-content-loader.ts` (`getProfile`, `getSEOMetadata`)
- UI strings: `lib/i18n/translations.ts`
- Never hardcode user-visible strings

## File Structure
- Translation files in `content/{lang}/*.json` (`metadata.json`, `profile.json`)
- Keep keys consistent across all locales

## Adding New Strings
1. Add key to all locale files
2. Use descriptive, hierarchical keys (e.g., `page.section.label`)
3. Include context comments for translators

## Quality
- No missing translations in any locale
- Proper RTL support if needed
- Date/number formatting via locale-aware APIs
