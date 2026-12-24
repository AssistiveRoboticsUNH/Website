import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import {
  RESEARCH_PAPERS_SHOWN,
  type ResearchArea,
  type ResearchFigure,
} from "@/data/research";
import type { Publication } from "@/data/publications";
import { cn } from "@/lib/utils";

/** Figures at least this many times wider than tall run the full container width. */
const WIDE_FIGURE_RATIO = 1.2;

export type AreaLayout = "wide" | "side" | "text";

/**
 * Layout follows from the figure, so nobody sets it. A landscape diagram runs
 * across the container under the text and papers, at a size where its labels
 * stay legible. A portrait one sits beside the text with the papers under it.
 * An area without a figure splits text and papers.
 */
export function areaLayouts(areas: ResearchArea[]): AreaLayout[] {
  return areas.map(({ figure }) => {
    if (!figure) return "text";
    return figure.width / figure.height >= WIDE_FIGURE_RATIO ? "wide" : "side";
  });
}

export function ResearchAreaSection({ area, layout }: { area: ResearchArea; layout: AreaLayout }) {
  const heading = <h2 id={`${area.slug}-title`}>{area.title}</h2>;
  const body = (
    <>
      {area.paragraphs.map((p) => (
        <p key={p} className="measure mt-4 text-slate-600">
          {p}
        </p>
      ))}
      {area.link && (
        <div className="mt-6">
          <ButtonLink href={area.link.url} variant="secondary" external>
            {area.link.label}
          </ButtonLink>
        </div>
      )}
    </>
  );

  return (
    <section
      id={area.slug}
      aria-labelledby={`${area.slug}-title`}
      className="scroll-mt-24 border-t border-line py-12 first:border-t-0 first:pt-10 md:py-16 md:first:pt-12"
    >
      {layout === "wide" && area.figure && (
        // Below lg: text, diagram, papers, so the diagram follows the text it
        // illustrates. From lg: text and papers side by side, the diagram
        // across the container under both. On phones it runs edge to edge.
        <Reveal className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            {heading}
            {body}
          </div>
          <AreaFigure
            figure={area.figure}
            bleed
            className="order-2 mt-10 lg:order-3 lg:col-span-12 lg:mt-12"
            sizes="(min-width: 1200px) 1120px, 100vw"
          />
          <PaperList area={area} className="order-3 mt-10 lg:order-2 lg:col-span-5 lg:mt-2" />
        </Reveal>
      )}

      {layout === "side" && area.figure && (
        // Phones read text, diagram, papers. From lg the text takes 5 columns
        // and the diagram 7 beside it, with the papers under the diagram.
        <Reveal className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div className="lg:col-span-5">
            {heading}
            {body}
          </div>
          <div className="lg:col-span-7">
            <AreaFigure
              figure={area.figure}
              className="mt-10 lg:mt-1"
              sizes="(min-width: 1200px) 650px, (min-width: 1024px) 58vw, 100vw"
            />
            <PaperList area={area} className="mt-10" />
          </div>
        </Reveal>
      )}

      {layout === "text" && (
        <Reveal className="md:grid md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            {heading}
            {body}
          </div>
          <PaperList area={area} className="mt-8 md:col-span-5 md:mt-2" />
        </Reveal>
      )}
    </section>
  );
}

function venueLabel(paper: Publication) {
  return paper.kind === "preprint" ? "Preprint" : paper.venue;
}

/** The figure's paper, by its short name when the title has one before a colon. */
function shortTitle(title: string) {
  const head = title.split(":")[0];
  return head !== title && head.length <= 30 ? head : title;
}

function AreaFigure({
  figure,
  bleed = false,
  className,
  sizes,
}: {
  figure: ResearchFigure;
  /** Run past the container gutters to the screen edges on phones. */
  bleed?: boolean;
  className?: string;
  sizes: string;
}) {
  const { paper } = figure;
  return (
    <figure className={className}>
      <div
        className={cn(
          "overflow-hidden rounded-lg border border-line bg-white p-2 sm:p-4",
          bleed && "-mx-6 rounded-none border-x-0 sm:mx-0 sm:rounded-lg sm:border-x",
        )}
      >
        <Image
          src={figure.image}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          sizes={sizes}
          quality={90}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="measure mt-3 text-sm leading-relaxed text-slate-600">
        {figure.caption && <>{figure.caption} </>}
        From{" "}
        <TextLink href={`/publications#${paper.slug}`}>{shortTitle(paper.title)}</TextLink>
        <span className="label ml-2 whitespace-nowrap">
          {venueLabel(paper)} {paper.year}
        </span>
      </figcaption>
    </figure>
  );
}

function PaperRow({ paper }: { paper: Publication }) {
  return (
    <li className="border-b border-line">
      {/* A plain link: a client-side jump does not set :target, so the paper's highlight would not show. */}
      <a href={`/publications#${paper.slug}`} className="group block py-3.5">
        <span className="block font-medium leading-snug text-ink-900 transition-colors group-hover:text-ink-700">
          {paper.title}
        </span>
        <span className="label mt-1.5 block">
          {paper.year} · {venueLabel(paper)}
        </span>
      </a>
    </li>
  );
}

/** The area's newest papers; the rest open in place under "Show N more". */
function PaperList({ area, className }: { area: ResearchArea; className?: string }) {
  const shown = area.papers.slice(0, RESEARCH_PAPERS_SHOWN);
  const rest = area.papers.slice(RESEARCH_PAPERS_SHOWN);

  return (
    <div className={className}>
      <ul aria-label={`Papers on ${area.title.toLowerCase()}`} className="border-t border-line">
        {shown.map((paper) => (
          <PaperRow key={paper.slug} paper={paper} />
        ))}
      </ul>
      {rest.length > 0 && (
        // Opening it continues the list in place; the summary then goes away.
        <details className="group">
          <summary className="mt-4 inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-ink-700 transition-colors group-open:hidden hover:text-ink-900 [&::-webkit-details-marker]:hidden">
            Show {rest.length} more
            <ChevronDown aria-hidden className="h-4 w-4" strokeWidth={1.75} />
          </summary>
          <ul>
            {rest.map((paper) => (
              <PaperRow key={paper.slug} paper={paper} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
