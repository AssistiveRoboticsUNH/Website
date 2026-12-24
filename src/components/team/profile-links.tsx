import { Globe, GraduationCap, Mail } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.82 2.67 4.82 6.13V21h-4v-4.97c0-1.19-.02-2.71-1.65-2.71-1.65 0-1.9 1.29-1.9 2.62V21h-4V9.75Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.72H5.58L16.67 19.2Z" />
    </svg>
  );
}

function OrcidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.3 17.2H6.8V7.4h1.5v9.8Zm-.75-11a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9Zm3.2 1.2h4.04c3.85 0 5.54 2.75 5.54 4.9 0 2.35-1.83 4.9-5.52 4.9h-4.06V7.4Zm1.5 1.36v7.08h2.4c3.42 0 4.2-2.6 4.2-3.54 0-1.53-.98-3.54-4.15-3.54h-2.45Z" />
    </svg>
  );
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Email: Mail,
  Scholar: GraduationCap,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  X: XIcon,
  ORCID: OrcidIcon,
  Website: Globe,
};

/** One row of small icon links for a person's email and profiles; a border appears on hover. */
export function ProfileLinks({
  member,
  className,
}: {
  member: TeamMember;
  className?: string;
}) {
  if (member.links.length === 0) return null;

  return (
    <ul className={cn("-ml-1 flex flex-nowrap gap-1", className)}>
      {member.links.map((link) => {
        const Icon = ICONS[link.label] ?? Globe;
        const external = !link.href.startsWith("mailto:");
        return (
          <li key={link.href}>
            <a
              href={link.href}
              aria-label={`${member.name}: ${link.label}`}
              title={link.label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-6 w-6 items-center justify-center rounded-md border border-transparent text-ink-700 transition-colors hover:border-line hover:bg-fog hover:text-ink-900"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
