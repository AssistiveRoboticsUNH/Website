"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { NAV_LINKS } from "@/data/nav";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

/** Where "Contact" leads: the Team page's join and contact section. */
const CONTACT_HREF = "/team#join";

/** The logo at its display size: 32px tall at the file's 973:304 ratio. */
function Logo() {
  return (
    <Image
      src="/images/brand/carl-logo.png"
      alt={SITE.shortName}
      width={103}
      height={32}
      loading="eager"
      className="h-8 w-auto"
    />
  );
}

/** Solid sticky header on every route (docs/DESIGN.md §6). */
export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // The menu is a native modal dialog: the browser traps focus inside it,
  // makes the page behind it inert, and closes it on Esc.
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (menuOpen && !node.open) node.showModal();
    if (!menuOpen && node.open) node.close();
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <Container>
        <div className="flex h-18 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo />
            <span aria-hidden className="hidden h-5 w-px bg-line lg:block" />
            <span className="hidden text-sm text-slate-600 lg:block">{SITE.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm transition-colors",
                    active
                      ? "text-ink-900 underline decoration-ink-900 decoration-2 underline-offset-[6px]"
                      : "text-slate-600 hover:text-ink-900",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={CONTACT_HREF}
              className="text-sm text-slate-600 transition-colors hover:text-ink-900"
            >
              Contact
            </Link>
          </nav>

          <button
            ref={menuButton}
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="text-ink-900 md:hidden"
          >
            <Menu className="h-6 w-6" strokeWidth={1.75} />
          </button>
        </div>
      </Container>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => {
          setMenuOpen(false);
          menuButton.current?.focus();
        }}
        onClick={(e) => e.target === e.currentTarget && setMenuOpen(false)}
        onKeyDown={(e) => {
          // Keep Tab cycling inside the sheet instead of passing to the browser's toolbar.
          if (e.key !== "Tab") return;
          const items = e.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
          const first = items[0];
          const last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink-950/50 md:hidden"
      >
        <div className="border-b border-line bg-white pb-6">
          <Container>
            <div className="flex h-18 items-center justify-between">
              <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center">
                <Logo />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="text-ink-900"
              >
                <X className="h-6 w-6" strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Main" className="flex flex-col border-t border-line">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-line py-4 text-xl text-ink-900"
                  >
                    <span
                      className={cn(
                        active && "underline decoration-ink-900 decoration-2 underline-offset-[6px]",
                      )}
                    >
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <Link
              href={CONTACT_HREF}
              onClick={() => setMenuOpen(false)}
              className="mt-6 flex items-center justify-between gap-4 rounded-md bg-fog px-4 py-3"
            >
              <span className="text-sm font-medium text-ink-900">Contact</span>
              <span className="label-sm text-slate-400">{SITE.email}</span>
            </Link>
          </Container>
        </div>
      </dialog>
    </header>
  );
}
