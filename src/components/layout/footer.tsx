import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { CurrentYear } from "@/components/layout/current-year";
import { NAV_LINKS } from "@/data/nav";
import { SITE } from "@/data/site";

const footerLink = "text-sm text-white/70 transition-colors hover:text-white";

/** The only dark surface on the site (docs/DESIGN.md §2). */
export function Footer() {
  return (
    <footer className="bg-ink-950 text-white">
      <Container>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Image
              src="/images/brand/carl-logo-light.png"
              alt={SITE.shortName}
              width={103}
              height={32}
              className="h-8 w-auto"
            />
            <a
              href={`mailto:${SITE.email}`}
              className="mt-5 inline-block text-sm text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              {SITE.email}
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/team#join" className={footerLink}>
                  Join the lab
                </Link>
              </li>
              <li>
                <a
                  href={SITE.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLink}
                >
                  Google Scholar
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLink}
                >
                  GitHub
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <address className="space-y-1 text-sm not-italic text-white/70">
              <p>
                {SITE.address.building}, {SITE.address.room}
              </p>
              <p>{SITE.address.department}</p>
              <p>{SITE.address.university}</p>
              <p>
                {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <p className="label-sm text-white/60">
            © <CurrentYear /> {SITE.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
