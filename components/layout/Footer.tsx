import { Mail, Rss } from "lucide-react";
import Link from "next/link";
import { LinkTracker } from "@/components/shared/LinkTracker";
import type { Profile } from "@/lib/i18n/content-loader";
import type { UiStrings } from "@/lib/i18n/translations";

interface FooterProps {
  lang: string;
  profile: Profile;
  ui: UiStrings;
  allRightsReserved: string;
}

export function Footer({ lang, profile, ui, allRightsReserved }: FooterProps) {
  const { name, email } = profile.personalInfo;

  return (
    <footer id="contact" className="mt-24 border-t border-line">
      <LinkTracker />
      <div className="container flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight hover:text-primary"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {email}
            </a>
          )}
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {profile.socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track={`Social: ${link.name}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground md:items-end">
          <div className="flex gap-4">
            <Link
              href={`/${lang}/privacy`}
              className="transition-colors hover:text-foreground"
            >
              {ui.privacyPolicy}
            </Link>
            <a
              href="/feed.xml"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Rss className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.rss}
            </a>
          </div>
          <p className="text-dim">
            © {new Date().getFullYear()} {name}. {allRightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
