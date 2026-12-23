"use client";

import { useEffect } from "react";
import { trackEvent, trackExternalLink } from "@/lib/analytics";

// One delegated listener instead of hydrating every link: server-rendered
// <a data-track="Project: X"> gets tracked without becoming a client component.
export function LinkTracker(): null {
  useEffect(() => {
    const onClick = (event: MouseEvent): void => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[data-track]");
      if (link) trackExternalLink(link.href, link.dataset.track);

      const contact = target.closest<HTMLAnchorElement>(
        'a[href^="mailto:"], a[href^="https://wa.me/"]',
      );
      if (contact) {
        trackEvent("contact_click", {
          method: contact.protocol === "mailto:" ? "email" : "whatsapp",
        });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
