import type { GalleryGroup, GalleryPhoto } from "@/data/gallery";

/**
 * The summed width-to-height ratio a full row aims for: about three landscape
 * photos. At the 1280px content width that puts rows near 330px tall.
 */
const TARGET = 3.6;

/** Rows narrower than this share of TARGET stop growing and sit left-aligned. */
const MIN_FILL = 0.6;

/** Groups with more photos than this break into rows of their own. */
const MAX_SHARED = 3;

export type RowPhoto = { photo: GalleryPhoto; index: number; ratio: number };

export type RowSegment = {
  group: GalleryGroup;
  groupIndex: number;
  /** First column of this segment in its row, from 1. */
  column: number;
  /** Whether this segment opens its group, and so carries the heading. */
  heading: boolean;
  photos: RowPhoto[];
};

export type GalleryRow = {
  segments: RowSegment[];
  /** Summed photo ratios: the row's width over its height. */
  ratio: number;
  /** Whether the row continues the group of the row above. */
  continues: boolean;
  /** Share of the content width the row fills, 1 for a full row. */
  fill: number;
};

const ratioOf = (photo: GalleryPhoto) => photo.width / photo.height;
const sum = (photos: RowPhoto[]) => photos.reduce((total, p) => total + p.ratio, 0);

/**
 * Splits items into runs whose ratio sums land closest to TARGET: an item
 * joins the current run only if that brings the sum nearer the target.
 */
function pack<T>(items: T[], ratio: (item: T) => number, alone: (item: T) => boolean): T[][] {
  const runs: T[][] = [];
  let run: T[] = [];
  let total = 0;
  for (const item of items) {
    const r = ratio(item);
    const fits = Math.abs(total + r - TARGET) <= Math.abs(total - TARGET);
    if (run.length > 0 && (alone(item) || alone(run[0]) || !fits)) {
      runs.push(run);
      run = [];
      total = 0;
    }
    run.push(item);
    total += r;
  }
  if (run.length > 0) runs.push(run);
  return runs;
}

/**
 * Splits a large group, in order, into as many rows as its ratios fill at
 * TARGET, cutting each row where the running sum is nearest its even share.
 * Unlike `pack`, no row is left with a lone, oversized last photo.
 */
function balance(photos: RowPhoto[]): RowPhoto[][] {
  const total = sum(photos);
  const count = Math.max(1, Math.round(total / TARGET));
  const rows: RowPhoto[][] = [];
  let row: RowPhoto[] = [];
  let running = 0;
  photos.forEach((photo, i) => {
    const cut = (rows.length + 1) * (total / count);
    const left = photos.length - i;
    const rowsLeft = count - rows.length;
    const nearer = Math.abs(running - cut) < Math.abs(running + photo.ratio - cut);
    if (row.length > 0 && rowsLeft > 1 && (nearer || left < rowsLeft)) {
      rows.push(row);
      row = [];
    }
    row.push(photo);
    running += photo.ratio;
  });
  rows.push(row);
  return rows;
}

/**
 * Lays the gallery out as justified rows, newest first. Small groups (up to
 * three photos) stay whole and share rows with their neighbours; larger
 * groups fill rows of their own. Every photo in a row gets the same height,
 * so a row has no empty cells and no ragged bottom.
 */
export function galleryRows(groups: GalleryGroup[]): GalleryRow[] {
  type Unit = { group: GalleryGroup; groupIndex: number; heading: boolean; photos: RowPhoto[]; big: boolean };

  let index = 0;
  const units: Unit[] = groups.flatMap((group, groupIndex) => {
    const photos = group.photos.map((photo) => ({ photo, index: index++, ratio: ratioOf(photo) }));
    const big = photos.length > MAX_SHARED;
    const chunks = big ? balance(photos) : [photos];
    return chunks.map((chunk, i) => ({ group, groupIndex, heading: i === 0, photos: chunk, big }));
  });

  return pack(units, (u) => sum(u.photos), (u) => u.big).map((run) => {
    let column = 1;
    const segments = run.map((unit) => {
      const segment = { ...unit, column };
      column += unit.photos.length;
      return segment;
    });
    const ratio = run.reduce((total, unit) => total + sum(unit.photos), 0);
    return {
      segments,
      ratio,
      continues: !run[0].heading,
      fill: Math.min(1, ratio / (TARGET * MIN_FILL)),
    };
  });
}
