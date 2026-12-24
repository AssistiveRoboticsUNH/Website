import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/shared/json-ld";
import { RobotGrid } from "@/components/shared/robot-grid";
import { PersonCard, Portrait } from "@/components/team/person-card";
import { ProfileLinks } from "@/components/team/profile-links";
import { ButtonLink } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { getRobots } from "@/data/robots";
import { DEFAULT_ROLE, getTeam, type TeamMember } from "@/data/team";
import { breadcrumbNode, graph, personNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Team: Momotaz Begum and Lab Members",
  description:
    "Members of the Cognitive Assistive Robotics Lab at UNH, led by Professor Momotaz Begum: Doctor of Philosophy, Masters and Undergraduate students, alumni, and the lab's robots.",
  path: "/team",
});

/** Student groups named in the lead, in this order, when someone is in them. */
const STUDENT_GROUPS = ["phd", "masters", "undergrad"] as const;

/** "A", "A and B", "A, B and C". */
function list(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** The lead, computed from who is in the lab so it never goes stale. */
function teamLead(team: TeamMember[]) {
  const pi = team.find((m) => m.group === "pi");
  const students = STUDENT_GROUPS.filter((g) => team.some((m) => m.group === g)).map(
    (g) => DEFAULT_ROLE[g],
  );
  const includes = students.length ? `includes ${list(students)} students` : "";
  if (!pi) return includes ? `The lab ${includes}.` : undefined;
  return `The lab is led by Professor ${pi.name}${includes ? ` and ${includes}` : ""}.`;
}

/** Sub-section padding on this page (docs/DESIGN.md §5). */
const sectionClass = "scroll-mt-24 border-t border-line py-block";

export default function TeamPage() {
  const team = getTeam();
  const pi = team.find((m) => m.group === "pi");
  const members = team.filter((m) => m.group !== "pi" && m.group !== "alumni");
  const alumni = team.filter((m) => m.group === "alumni");
  const robots = getRobots();

  return (
    <>
      <JsonLd data={graph(breadcrumbNode("Team", "/team"), ...team.map(personNode))} />

      <PageHeader title="Team" lead={teamLead(team)} bordered={false} />

      <Container>
        <section id="humans" className="scroll-mt-24 pb-block">
          <h2>Human members</h2>

          {pi && (
            <div id={pi.slug} className="mt-heading flex scroll-mt-24 items-center gap-6 sm:gap-8">
              <Portrait
                member={pi}
                preload
                className="aspect-[4/5] w-32 shrink-0 sm:w-44"
                sizes="10rem"
              />
              <div className="min-w-0">
                <h3 className="text-xl leading-tight">{pi.name}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {pi.role}
                  {pi.role !== DEFAULT_ROLE.pi && ` · ${DEFAULT_ROLE.pi}`}
                </p>
                {pi.bio && <p className="measure mt-3 text-sm text-slate-600">{pi.bio}</p>}
                {pi.funFact && (
                  <p className="mt-2 text-sm text-slate-600">
                    <span className="text-ink-900">Fun fact:</span> {pi.funFact}
                  </p>
                )}
                <ProfileLinks member={pi} className="mt-3" />
              </div>
            </div>
          )}

          {members.length > 0 && (
            <Reveal>
              <ul className="mt-block grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:gap-x-8 xl:grid-cols-6">
                {members.map((member) => (
                  <PersonCard key={member.slug} member={member} />
                ))}
              </ul>
            </Reveal>
          )}
        </section>

        {robots.length > 0 && (
          <section id="robots" className={sectionClass}>
            <Reveal>
              <h2>Robot members</h2>
              <RobotGrid robots={robots} className="mt-heading" />
            </Reveal>
          </section>
        )}

        <section id="join" className={sectionClass}>
          {/* From lg the actions sit on the right, level with the note's last line. */}
          <Reveal className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-12">
            <div className="lg:col-span-7">
              <h2>Join or contact the lab</h2>
              <p className="measure mt-4 text-slate-600">
                Professor Begum is recruiting Doctor of Philosophy and Masters
                students. Send a short note on what you have built and what you
                want to work on.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 lg:col-span-5 lg:mt-0 lg:justify-end">
              <ButtonLink href={`mailto:${SITE.email}`}>Email the lab</ButtonLink>
              <span className="text-sm text-ink-900 select-all lg:order-first">{SITE.email}</span>
            </div>
          </Reveal>
        </section>

        {alumni.length > 0 && (
          <section id="alumni" className={sectionClass}>
            <Reveal>
              <h2>Alumni</h2>
              <ul className="mt-heading md:grid md:grid-cols-2 md:gap-x-12">
                {alumni.map((person) => (
                  <li
                    key={person.slug}
                    id={person.slug}
                    className="flex scroll-mt-24 flex-col gap-y-1 border-t border-line py-4 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6"
                  >
                    <span>
                      <span className="font-medium text-ink-900">{person.name}</span>
                      {person.level && (
                        <span className="label ml-3">{DEFAULT_ROLE[person.level]}</span>
                      )}
                    </span>
                    {person.now && <span className="text-sm text-slate-600">{person.now}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        )}
      </Container>
    </>
  );
}
