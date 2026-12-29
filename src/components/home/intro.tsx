import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { getResearchAreas } from "@/data/research";
import { SITE } from "@/data/site";
import { blurDataURL } from "@/lib/placeholder";

const LAB_PHOTO = "/images/lab/lab-team-2026.jpg";

/**
 * Lab name, one sentence on the work, the join link, the research areas, and
 * the lab photo, placed on one grid:
 *   - phones and tablets read title, text, photo, areas;
 *   - lg puts the areas beside the title and text, with the photo under both
 *     at the full container width;
 *   - xl sets the title, text and areas in 5 columns beside the photo in 7,
 *     the title on the photo's top edge and the area list on its bottom.
 */
export async function Intro() {
  const blur = await blurDataURL(LAB_PHOTO);
  return (
    <section className="pt-block pb-section">
      <Container>
        <div className="grid lg:grid-cols-12 lg:gap-x-12">
          <h1 className="lg:col-span-7 lg:row-start-1 xl:col-span-5 xl:text-[clamp(2.25rem,3.9vw,3.5rem)]">{SITE.name}</h1>

          <div className="mt-4 lg:col-span-7 lg:row-start-2 xl:col-span-5">
            <p className="text-sm text-balance text-slate-600">
              {/* Each segment stays on one line; the line breaks only between them. */}
              <span className="whitespace-nowrap">{SITE.address.department} ·</span>{" "}
              <span className="whitespace-nowrap">{SITE.address.university} ·</span>{" "}
              <span className="whitespace-nowrap">
                Led by{" "}
                <Link
                  href="/team#momotaz-begum"
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-ink-900 hover:decoration-ink-700"
                >
                  Professor Momotaz Begum
                </Link>
              </span>
            </p>
            <p className="measure-lead mt-6 text-lg leading-relaxed text-slate-600">
              We study how robots learn manipulation skills from a few human
              demonstrations, and how a robot can detect during execution that
              its learned policy is about to fail.
            </p>
            <Link
              href="/team#join"
              className="group mt-6 inline-flex items-center gap-2 font-medium text-ink-900"
            >
              <span className="underline decoration-line underline-offset-4 transition-colors group-hover:decoration-ink-700">
                Join the lab
              </span>
              <span
                aria-hidden
                className="text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink-900"
              >
                →
              </span>
            </Link>
          </div>

          <ul
            aria-label="Research areas"
            className="mt-block border-t border-line lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-3 lg:self-start xl:col-span-5 xl:col-start-1 xl:row-span-1 xl:row-start-3 xl:mt-block xl:self-end"
          >
            {getResearchAreas().map((area) => (
              <li key={area.slug} className="border-b border-line">
                <Link
                  href={`/research#${area.slug}`}
                  className="group flex items-center justify-between gap-4 py-3.5 text-ink-900"
                >
                  <span className="font-medium">{area.title}</span>
                  <span
                    aria-hidden
                    className="text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink-900"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Phones place the photo between the text and the area list. */}
          <figure className="row-start-3 mt-block lg:col-span-12 lg:row-start-3 xl:col-span-7 xl:col-start-6 xl:row-span-3 xl:row-start-1 xl:mt-0">
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg bg-fog">
              <Image
                src={LAB_PHOTO}
                alt="CARL researchers in the lab with Boston Dynamics Spot and a Hello Robot Stretch"
                fill
                preload
                fetchPriority="high"
                // The photo spans the container less its gutters (at most 3rem
                // each) below xl, and 7 of 12 columns (about 750px) from xl.
                sizes="(min-width: 1280px) 750px, calc(100vw - 3rem)"
                placeholder="blur"
                blurDataURL={blur}
                style={{ objectFit: "cover" }}
                className="object-cover"
              />
            </div>
            <figcaption className="label-sm mt-3 text-slate-400">
              The lab in {SITE.address.building}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
