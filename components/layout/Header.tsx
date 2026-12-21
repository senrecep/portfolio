import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import type { Profile } from "@/lib/i18n/content-loader";
import type { UiStrings } from "@/lib/i18n/translations";

interface SiteHeaderProps {
  lang: string;
  profile: Profile;
  ui: UiStrings;
}

interface NavItem {
  key: string;
  href: string;
  label: string;
}

export function SiteHeader({ lang, profile, ui }: SiteHeaderProps) {
  const { name, email } = profile.personalInfo;
  const nav: NavItem[] = [
    { key: "work", href: `/${lang}#work`, label: ui.nav.work },
    { key: "writing", href: `/${lang}/blog`, label: ui.nav.writing },
    { key: "gists", href: `/${lang}#gists`, label: ui.nav.gists },
    { key: "resume", href: `/${lang}/resume`, label: ui.nav.resume },
    { key: "contact", href: "#contact", label: ui.nav.contact },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        {ui.skipToContent}
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-background/95">
        <div className="container flex flex-wrap items-center gap-x-4 md:h-14 md:flex-nowrap">
          <Link
            href={`/${lang}`}
            className="flex h-14 shrink-0 items-center gap-2.5 rounded-md"
          >
            <Image
              src="/icon.png"
              alt=""
              width={28}
              height={28}
              sizes="28px"
              className="h-7 w-7 rounded-md bg-white"
            />
            <span className="text-sm font-semibold tracking-tight">{name}</span>
          </Link>

          <nav
            aria-label={ui.mainNav}
            className="order-last -mx-5 w-[calc(100%+2.5rem)] shrink-0 overflow-x-auto border-t border-line px-5 md:order-none md:mx-0 md:w-auto md:overflow-visible md:border-0 md:px-0"
          >
            <ul className="flex h-10 items-center gap-1 md:h-auto">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex h-8 items-center whitespace-nowrap rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-panel-2 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex h-14 items-center gap-2">
            <LanguageSwitcher lang={lang} label={ui.language} />
            <ThemeToggle labels={ui.theme} />
            {email && (
              <a
                href={`mailto:${email}`}
                className="hidden h-8 items-center rounded-md bg-accent px-3 text-[13px] font-semibold text-accent-foreground transition-colors hover:bg-accent/90 sm:inline-flex"
              >
                {ui.getInTouch}
              </a>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
