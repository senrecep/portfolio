import { ArrowUpRight } from "lucide-react";
import type { Certificate } from "@/lib/i18n/content-loader";

interface CertificatesProps {
  certificates: Certificate[];
  translations: {
    title: string;
    viewCredential: string;
  };
}

export function Certificates({
  certificates,
  translations,
}: CertificatesProps) {
  if (certificates.length === 0) return null;

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="reveal container py-16 md:py-24"
    >
      <h2
        id="certificates-title"
        className="border-b border-line pb-6 text-[2rem] font-semibold leading-tight tracking-display md:text-5xl"
      >
        {translations.title}
      </h2>
      <ul className="divide-y divide-line">
        {certificates.map((cert) => (
          <li
            key={`${cert.title}-${cert.issuer}`}
            className="grid grid-cols-1 gap-x-6 gap-y-1 py-5 sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,16rem)_auto] sm:items-baseline"
          >
            <span className="font-mono text-xs tabular-nums text-dim">
              {cert.issueDate}
            </span>
            <h3 className="font-medium tracking-tight">{cert.title}</h3>
            <p className="text-sm text-muted-foreground">{cert.issuer}</p>
            {cert.credentialUrl ? (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track={`Certificate: ${cert.title}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                {translations.viewCredential}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="hidden sm:block" />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
