import Link from "next/link";
import { cn } from "@/lib/utils";

const textLinkClass =
  "text-ink-700 underline decoration-line underline-offset-4 transition-colors hover:text-ink-900 hover:decoration-ink-700";

/**
 * Inline underlined link. External hrefs open in a new tab. A link with a
 * #fragment is a plain <a>: a client-side jump does not set :target, so the
 * highlight on the destination (a paper on /publications) would never show.
 */
export function TextLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const classes = cn(textLinkClass, className);

  if (href.startsWith("/") && !href.includes("#")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
