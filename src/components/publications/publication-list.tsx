"use client";

import Image from "next/image";
import { Rail } from "@/components/layout/rail";
import { PaperCover } from "@/components/publications/paper-cover";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ChevronDown, ExternalLink, Play } from "lucide-react";
import {
  publicationLinks,
  publicationUrl,
  type Publication,
} from "@/lib/publications";
import { cn } from "@/lib/utils";

/** Fired after the list writes ?year=, so the URL store re-reads it. */
const YEAR_EVENT = "publications:year";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  window.addEventListener(YEAR_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(YEAR_EVENT, onChange);
  };
}

/** ?year=2026 as 2026 when it is one of the list's years. */
function yearParam(years: number[]): number | null {
  const value = Number(new URLSearchParams(window.location.search).get("year"));
  return years.includes(value) ? value : null;
}

/**
 * Papers as rows grouped by year. Venues share one neutral chip style; the
 * active year filter is the page's single crimson element. The filter lives
 * in ?year=, so Back restores it and a filtered list can be shared; a #paper
 * from another year wins over it. The static HTML is the unfiltered list.
 */
export function PublicationList({
  publications,
  years: allYears,
  people = {},
}: {
  publications: Publication[];
  years: number[];
  /** Author name → slug on /team, for the lab's own people. */
  people?: Record<string, string>;
}) {
  const [openVideo, setOpenVideo] = useState<string | null>(null);

  const yearOfPaper = (slug: string) => publications.find((p) => p.slug === slug)?.year;
  // The filter in the URL, unless the #hash names a paper it would hide.
  const conflict = () => {
    const year = yearParam(allYears);
    const hashYear = yearOfPaper(decodeURIComponent(window.location.hash.slice(1)));
    return year !== null && hashYear !== undefined && hashYear !== year;
  };
  const year = useSyncExternalStore(
    subscribe,
    () => (conflict() ? null : yearParam(allYears)),
    () => null,
  );

  // Drop a ?year= the #hash overrode, so the URL says what the page shows.
  useEffect(() => {
    const check = () => {
      if (!conflict()) return;
      history.replaceState(null, "", window.location.pathname + window.location.hash);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  });

  const selectYear = (next: number | null) => {
    const url = next === null ? window.location.pathname : `${window.location.pathname}?year=${next}`;
    history.pushState(null, "", url);
    window.dispatchEvent(new Event(YEAR_EVENT));
  };

  const shown = year ? publications.filter((p) => p.year === year) : publications;
  const years = year ? [year] : allYears;

  return (
    <div>
      <Rail
        as="div"
        className="pb-heading"
        labelClassName="lg:pt-1"
        label={<span className="label hidden lg:inline">Filter</span>}
      >
        <div className="-mx-gutter flex flex-nowrap items-center gap-2 overflow-x-auto px-gutter [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          <span className="label mr-2 shrink-0 lg:hidden">Filter</span>
          <FilterChip active={year === null} neutral onClick={() => selectYear(null)}>
            All
          </FilterChip>
          {allYears.map((y) => (
            <FilterChip key={y} active={year === y} onClick={() => selectYear(year === y ? null : y)}>
              {y}
            </FilterChip>
          ))}
        </div>
      </Rail>

      {years.map((groupYear) => {
        const papers = shown.filter((p) => p.year === groupYear);
        if (papers.length === 0) return null;

        return (
          <Rail
            key={groupYear}
            id={String(groupYear)}
            className="scroll-mt-32 border-t border-line"
            labelClassName="flex items-baseline gap-4 pt-5 lg:flex-col lg:gap-1 lg:pt-8"
            label={
              <>
                <h2 className="font-mono text-sm font-medium tracking-[0.02em] text-ink-900">
                  {groupYear}
                </h2>
                <span className="label">
                  {papers.length} {papers.length === 1 ? "paper" : "papers"}
                </span>
              </>
            }
          >
            <ol>
              {papers.map((paper) => (
                <PublicationRow
                  key={paper.slug}
                  paper={paper}
                  people={people}
                  videoOpen={openVideo === paper.slug}
                  onToggleVideo={() =>
                    setOpenVideo(openVideo === paper.slug ? null : paper.slug)
                  }
                />
              ))}
            </ol>
          </Rail>
        );
      })}
    </div>
  );
}

function FilterChip({
  active,
  neutral = false,
  onClick,
  children,
}: {
  active: boolean;
  /** The default state was not chosen by the visitor, so it stays off crimson. */
  neutral?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 rounded-full border px-3.5 py-1 font-mono text-xs transition-colors",
        active
          ? neutral
            ? "border-ink-900 bg-ink-900 text-white"
            : "border-crimson bg-crimson text-white"
          : "border-line text-slate-600 hover:border-ink-700 hover:text-ink-900",
      )}
    >
      {children}
    </button>
  );
}

/** Authors in paper order; the lab's own people link to their card on /team. */
function Authors({ authors, people }: { authors: string[]; people: Record<string, string> }) {
  return (
    <>
      {authors.map((name, i) => (
        <span key={name}>
          {i > 0 && ", "}
          {people[name] ? (
            <a
              href={`/team#${people[name]}`}
              className="underline-offset-4 hover:underline"
            >
              {name}
            </a>
          ) : (
            name
          )}
        </span>
      ))}
    </>
  );
}

function PublicationRow({
  paper,
  people,
  videoOpen,
  onToggleVideo,
}: {
  paper: Publication;
  people: Record<string, string>;
  videoOpen: boolean;
  onToggleVideo: () => void;
}) {
  const url = publicationUrl(paper);

  const venueLabel = paper.kind === "preprint" ? "Preprint" : paper.venue;
  const chip =
    "label-sm inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-ink-900 transition-colors hover:border-ink-700 hover:bg-fog";

  return (
    <li id={paper.slug} className="paper-row scroll-mt-24 border-b border-line py-6 last:border-b-0 sm:py-8">
      {/*
        Figure, text, then venue and links. Up to lg the links sit under the
        text; from xl they move into their own column on the title's row.
      */}
      <div className="grid gap-y-4 sm:grid-cols-12 sm:grid-rows-[auto_1fr] sm:gap-x-8">
        <div
          className={cn(
            "relative hidden aspect-[16/10] overflow-hidden rounded-md border border-line sm:col-span-4 sm:row-span-2 sm:block lg:col-span-3",
            paper.image ? "bg-white" : "bg-fog",
          )}
        >
          {paper.image ? (
            <Image
              src={paper.image}
              alt={paper.imageAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 15rem, (min-width: 640px) 33vw, 100vw"
              className="object-contain p-2"
            />
          ) : (
            <PaperCover slug={paper.slug} title={paper.title} />
          )}
        </div>

        <div className="sm:col-span-8 lg:col-span-9 xl:col-span-7 xl:row-span-2">
          <h3>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink-700"
              >
                {paper.title}
              </a>
            ) : (
              paper.title
            )}
          </h3>
          <p className="measure mt-2 text-sm text-slate-600">
            <Authors authors={paper.authors} people={people} />
          </p>
          {paper.summary && (
            <p className="measure mt-2 text-sm text-ink-900/80">{paper.summary}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:col-span-8 lg:col-span-9 xl:col-span-2 xl:row-span-2 xl:flex-col xl:items-start">
          <span
            title={paper.venueFull}
            className="label-sm rounded-md bg-fog px-2.5 py-1.5 text-slate-600"
          >
            {venueLabel}
          </span>
          {publicationLinks(paper).map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={chip}
            >
              {link.label}
              <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
            </a>
          ))}
          {paper.video && (
            <button
              type="button"
              onClick={onToggleVideo}
              aria-expanded={videoOpen}
              className={chip}
            >
              Video
              {videoOpen ? (
                <ChevronDown className="h-3 w-3" strokeWidth={1.75} />
              ) : (
                <Play className="h-3 w-3" strokeWidth={1.75} />
              )}
            </button>
          )}
        </div>
      </div>

      {videoOpen && paper.video && (
        <div className="mt-6 overflow-hidden rounded-lg border border-line">
          <div className="relative aspect-video w-full">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={paper.video}
              title={paper.title}
              allowFullScreen
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
        </div>
      )}
    </li>
  );
}
