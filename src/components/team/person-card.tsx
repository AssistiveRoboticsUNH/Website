import Image from "next/image";
import { ProfileLinks } from "@/components/team/profile-links";
import type { TeamMember } from "@/data/team";
import { blurDataURL } from "@/lib/placeholder";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

/**
 * Portrait at a fixed ratio, or initials when no photo is on file. A blurred
 * copy of the photo shows until it loads.
 */
export async function Portrait({
  member,
  sizes,
  preload,
  className,
}: {
  member: TeamMember;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const blur = member.image ? await blurDataURL(member.image) : undefined;
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-ink-900/[0.06]", className)}>
      {member.image ? (
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes={sizes}
          preload={preload}
          placeholder={blur ? "blur" : "empty"}
          blurDataURL={blur}
          // Read by next/image to fit the blur; the classes set them on the photo.
          style={{ objectFit: "cover", objectPosition: "top" }}
          className="object-cover object-top"
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center font-display text-4xl font-semibold tracking-tight text-ink-700/50"
        >
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

/** One lab member: photo, name, role, fun fact, profile links. */
export function PersonCard({ member }: { member: TeamMember }) {
  return (
    <li id={member.slug} className="flex scroll-mt-24 flex-col">
      <Portrait
        member={member}
        className="aspect-[4/5] w-full"
        sizes="(min-width: 1280px) 11rem, (min-width: 640px) 33vw, 50vw"
      />
      <h3 className="mt-4">{member.name}</h3>
      <p className="mt-0.5 text-sm text-slate-600">{member.role}</p>
      {member.funFact && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          <span className="text-ink-900">Fun fact:</span> {member.funFact}
        </p>
      )}
      <ProfileLinks member={member} className="mt-3" />
    </li>
  );
}
