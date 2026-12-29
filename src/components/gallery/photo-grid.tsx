"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryRows } from "@/components/gallery/rows";
import type { GalleryGroup } from "@/data/gallery";
import { dateLabel } from "@/lib/dates";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD = 50;

const controlButton =
  "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-white";

/**
 * Event groups as justified rows, newest first (see rows.ts): each group opens
 * with a heading (the event and its date) over its photos, and every photo in
 * a row shares one height at its real proportions. Phones show two photos
 * across at 4:3, a group's odd last photo across the full width. The first
 * group of each year carries a #year anchor. Opening a photo shows a
 * full-screen viewer over the whole gallery in display order: arrow keys,
 * swipe, a thumbnail strip, and a shareable #slug in the URL.
 *
 * Loading order: the first photo is preloaded at high priority; the rest load
 * as they near the screen (lazily, so they start after it), each showing a
 * blurred copy of itself until it arrives. In the viewer the open photo loads
 * first, at high priority, over the copy already shown in the grid (or the
 * blur); only once it has arrived do its neighbours and the thumbnail strip
 * load, so they never hold it up. After that, stepping through is instant.
 */
export function PhotoGrid({ groups }: { groups: GalleryGroup[] }) {
  const photos = useMemo(() => groups.flatMap((group) => group.photos), [groups]);
  const rows = useMemo(() => galleryRows(groups), [groups]);
  // The group each photo belongs to, by its index in `photos`.
  const groupOf = useMemo(
    () => groups.flatMap((group) => group.photos.map(() => group)),
    [groups],
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  // Whether the viewer has written a #slug, so closing it only clears its own hash.
  const hashSet = useRef(false);
  const [index, setIndex] = useState<number | null>(null);
  // Photos whose full-size viewer image has arrived, by slug.
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const markLoaded = useCallback(
    (slug: string) =>
      setLoaded((prev) => (prev.has(slug) ? prev : new Set(prev).add(slug))),
    [],
  );

  const count = photos.length;
  const wrap = useCallback((i: number) => (i + count) % count, [count]);

  const open = useCallback((i: number) => {
    setIndex(i);
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  const close = () => dialog.current?.close();

  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : wrap(i + delta))),
    [wrap],
  );

  // Open the photo named in the URL hash, so a shared link lands on it.
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    const i = photos.findIndex((p) => p.slug === slug);
    if (i < 0) return;
    const frame = requestAnimationFrame(() => open(i));
    return () => cancelAnimationFrame(frame);
  }, [photos, open]);

  // Keep the hash and the thumbnail strip in step with the open photo.
  useEffect(() => {
    const url = window.location.pathname + window.location.search;
    if (index === null) {
      if (hashSet.current) history.replaceState(null, "", url);
      hashSet.current = false;
      return;
    }
    history.replaceState(null, "", `${url}#${photos[index].slug}`);
    hashSet.current = true;
    strip.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index, photos]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Home") setIndex(0);
      else if (e.key === "End") setIndex(count - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, step, count]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > SWIPE_THRESHOLD) step(dx < 0 ? 1 : -1);
  };

  // The open photo plus, once it has loaded, its neighbours, stacked; only
  // the open one is visible.
  const current = index === null ? null : photos[index];
  const currentReady = current !== null && loaded.has(current.slug);
  const layers =
    index === null
      ? []
      : currentReady
        ? [...new Set([wrap(index - 1), index, wrap(index + 1)])]
        : [index];
  // Thumbnails wait for the first full-size photo, so they never slow it down.
  const stripReady = loaded.size > 0;

  return (
    <>
      <div>
        {rows.map((row, r) => (
          <div
            key={r}
            style={
              {
                "--cols": row.segments
                  .flatMap((segment) => segment.photos.map((p) => `${p.ratio.toFixed(4)}fr`))
                  .join(" "),
                "--fill": `${(row.fill * 100).toFixed(2)}%`,
              } as React.CSSProperties
            }
            className={cn(
              "grid grid-cols-2 gap-2 sm:max-w-(--fill) sm:[grid-template-columns:var(--cols)] sm:gap-x-4 sm:gap-y-0",
              r > 0 && (row.continues ? "mt-2 sm:mt-4" : "mt-block"),
            )}
          >
            {row.segments.map((segment, s) => {
              const year = yearOf(segment.group.date);
              const firstOfYear =
                segment.heading &&
                (segment.groupIndex === 0 || yearOf(groups[segment.groupIndex - 1].date) !== year);
              const headingId = `event-${segment.groupIndex}`;
              const odd = segment.photos.length % 2 === 1;
              const span = `${segment.column} / span ${segment.photos.length}`;
              return (
                <section
                  key={`${segment.groupIndex}-${segment.column}`}
                  aria-labelledby={segment.heading ? headingId : undefined}
                  aria-label={segment.heading ? undefined : segment.group.event}
                  className="contents"
                >
                  {segment.heading && (
                    <div
                      id={firstOfYear ? year : undefined}
                      style={{ "--span": span } as React.CSSProperties}
                      className={cn(
                        "col-span-2 flex scroll-mt-24 flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-3 sm:row-start-1 sm:mb-4 sm:self-end sm:[grid-column:var(--span)]",
                        s > 0 && "mt-6 sm:mt-0",
                      )}
                    >
                      <h2 id={headingId} className="text-[1.0625rem] leading-[1.3] tracking-normal text-ink-900">
                        {segment.group.event}
                      </h2>
                      <p className="label">
                        <time dateTime={segment.group.date}>{dateLabel(segment.group.date)}</time>
                      </p>
                    </div>
                  )}
                  {segment.photos.map(({ photo, index: i, ratio }, p) => {
                    const wide = odd && p === segment.photos.length - 1;
                    const share = (ratio / row.ratio) * row.fill;
                    return (
                      <button
                        key={photo.slug}
                        type="button"
                        data-photo={i}
                        onClick={() => open(i)}
                        aria-label={`View photo: ${photo.alt}`}
                        style={
                          {
                            "--col": String(segment.column + p),
                            "--ratio": `${photo.width} / ${photo.height}`,
                          } as React.CSSProperties
                        }
                        className={cn(
                          "group relative block w-full overflow-hidden rounded-lg bg-fog focus-visible:outline-offset-4 sm:row-start-2 sm:aspect-(--ratio) sm:[grid-column:var(--col)]",
                          wide ? "col-span-2 aspect-(--ratio)" : "aspect-[4/3]",
                        )}
                      >
                        <Image
                          src={photo.image}
                          alt={photo.alt}
                          fill
                          // Phones: the full width, or half of it less the gap, inside the 1.5rem gutters.
                          sizes={`(min-width: 1376px) ${Math.round(share * 1280)}px, (min-width: 640px) ${Math.ceil(share * 100)}vw, ${wide ? "calc(100vw - 3rem)" : "calc(50vw - 1.75rem)"}`}
                          preload={i === 0}
                          fetchPriority={i === 0 ? "high" : undefined}
                          placeholder={photo.blur ? "blur" : "empty"}
                          blurDataURL={photo.blur}
                          // Read by next/image to fit the blur; the class sets it on the photo.
                          style={{ objectFit: "cover" }}
                          className="object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:brightness-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </button>
                    );
                  })}
                </section>
              );
            })}
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink-950 p-0 text-white backdrop:bg-transparent open:animate-[fade-in_200ms_ease-out] motion-reduce:open:animate-none"
      >
        {index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 pt-4 sm:px-6">
              <p className="flex min-w-0 flex-wrap items-baseline gap-x-3 text-white/70" aria-live="polite">
                <span className="label-sm">
                  {index + 1} / {count}
                </span>
                <span className="truncate text-sm">{groupOf[index].event}</span>
                <span className="label-sm text-white/50">
                  <time dateTime={groupOf[index].date}>{dateLabel(groupOf[index].date)}</time>
                </span>
              </p>
              <button type="button" onClick={close} aria-label="Close photo viewer" className={controlButton}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              data-protect
              className="relative flex-1 touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onClick={(e) => e.target === e.currentTarget && close()}
            >
              {current && !currentReady && (
                <>
                  {/* The copy the grid already shows, else the blur, until the photo arrives. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={`placeholder-${current.slug}`}
                    ref={(img) => {
                      if (index !== null) showGridCopy(img, index);
                    }}
                    src={current.blur ?? TRANSPARENT}
                    alt=""
                    aria-hidden
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-contain p-2 blur-md sm:p-6"
                  />
                  <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
                    <span className="block h-full w-1/3 animate-[viewer-progress_1.1s_ease-in-out_infinite] bg-white/50 motion-reduce:w-full motion-reduce:animate-none motion-reduce:bg-white/20" />
                  </span>
                </>
              )}

              {layers.map((i) => {
                const photo = photos[i];
                const shown = i === index;
                const ratio = (photo.width / photo.height).toFixed(4);
                return (
                  <Image
                    key={photo.slug}
                    src={photo.image}
                    alt={shown ? photo.alt : ""}
                    aria-hidden={!shown}
                    fill
                    loading="eager"
                    fetchPriority={shown ? "high" : "low"}
                    // The photo fits the area between the top bar and the strip
                    // (about 10rem of the height), so it is often narrower than
                    // the screen; this keeps the browser from fetching a wider file.
                    sizes={`min(100vw, calc((100vh - 10rem) * ${ratio}))`}
                    draggable={false}
                    onLoad={() => markLoaded(photo.slug)}
                    onError={() => markLoaded(photo.slug)}
                    className={cn(
                      "pointer-events-none object-contain p-2 transition-opacity duration-300 ease-out motion-reduce:transition-none sm:p-6",
                      shown && loaded.has(photo.slug) ? "opacity-100" : "opacity-0",
                    )}
                  />
                );
              })}

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className={cn(controlButton, "absolute top-1/2 left-4 hidden -translate-y-1/2 sm:flex")}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className={cn(controlButton, "absolute top-1/2 right-4 hidden -translate-y-1/2 sm:flex")}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {count > 1 && (
              <div
                ref={strip}
                className="flex gap-2 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:justify-center sm:px-6"
              >
                {photos.map((photo, i) => (
                  <button
                    key={photo.slug}
                    type="button"
                    data-index={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === index}
                    className={cn(
                      "relative h-14 w-20 shrink-0 overflow-hidden rounded-md bg-white/10 transition-opacity focus-visible:outline-white",
                      i === index ? "opacity-100 ring-2 ring-white" : "opacity-45 hover:opacity-80",
                    )}
                  >
                    {stripReady && (
                      <Image src={photo.image} alt="" fill sizes="5rem" className="object-cover" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

/** A 1x1 transparent GIF, for a photo without a blur. */
const TRANSPARENT = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * Swaps the viewer's placeholder for the image the grid tile already shows,
 * when that has loaded: it is in the browser's cache, so it appears at once,
 * sharp, while the full-size file is on its way.
 */
function showGridCopy(placeholder: HTMLImageElement | null, index: number) {
  if (!placeholder) return;
  const tile = document.querySelector<HTMLImageElement>(`[data-photo="${index}"] img`);
  if (tile?.complete && tile.naturalWidth > 0 && tile.currentSrc) {
    placeholder.src = tile.currentSrc;
    placeholder.classList.remove("blur-md");
  }
}

function yearOf(date: string): string {
  return date.slice(0, 4);
}
