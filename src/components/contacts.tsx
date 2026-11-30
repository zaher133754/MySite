import { site } from "@/lib/site";

export function Contacts() {
  return (
    <header className="poster-contacts">
      <address className="flex flex-wrap items-center justify-center not-italic">
        <a
          href={site.telegram.url}
          aria-label={`Написать в Telegram ${site.telegram.handle}`}
          translate="no"
        >
          {site.telegram.handle}
        </a>
        <span className="contact-divider" aria-hidden="true" />
        <a href={`tel:${site.phone.number}`} aria-label={`Позвонить ${site.phone.label}`}>
          {site.phone.label}
        </a>
      </address>
    </header>
  );
}
