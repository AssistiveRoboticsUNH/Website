/**
 * Stand-in for papers without a figure: a bundle of demonstration-like
 * trajectories drawn from a seed of the paper's slug, so every paper gets a
 * distinct, stable cover with no file to maintain.
 */

const WIDTH = 320;
const HEIGHT = 200;

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Small deterministic PRNG (mulberry32). */
function random(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function trajectories(seed: number) {
  const rand = random(seed);
  const count = 7 + Math.floor(rand() * 5);
  const startY = HEIGHT * (0.25 + rand() * 0.5);
  const endY = HEIGHT * (0.25 + rand() * 0.5);
  const bend1 = HEIGHT * (rand() - 0.5) * 1.4;
  const bend2 = HEIGHT * (rand() - 0.5) * 1.4;

  return Array.from({ length: count }, (_, i) => {
    const spread = (i - (count - 1) / 2) * (4 + rand() * 3);
    const jitter = () => (rand() - 0.5) * 18;
    const y0 = startY + spread + jitter();
    const y3 = endY + spread * 0.4 + jitter();
    const c1 = HEIGHT / 2 + bend1 + spread * 1.6 + jitter();
    const c2 = HEIGHT / 2 + bend2 + spread * 1.2 + jitter();
    return `M -10 ${y0.toFixed(1)} C ${(WIDTH * 0.35).toFixed(1)} ${c1.toFixed(1)}, ${(WIDTH * 0.65).toFixed(1)} ${c2.toFixed(1)}, ${WIDTH + 10} ${y3.toFixed(1)}`;
  });
}

/** Short name before a colon ("MoK", "TAIL-Safe"), when there is one. */
function shortTitle(title: string): string | undefined {
  const head = title.split(":")[0].trim();
  return head !== title && head.length <= 24 ? head : undefined;
}

export function PaperCover({ slug, title }: { slug: string; title: string }) {
  const paths = trajectories(hash(slug));
  const lead = Math.floor(paths.length / 2);
  const name = shortTitle(title);

  return (
    <div aria-hidden className="absolute inset-0 bg-fog">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {paths.map((d, i) =>
          i === lead ? null : (
            <path key={i} d={d} fill="none" stroke="var(--color-slate-400)" strokeOpacity={0.55} strokeWidth={1} />
          ),
        )}
        <path d={paths[lead]} fill="none" stroke="var(--color-ink-900)" strokeWidth={1.75} />
      </svg>
      {name && (
        <span className="absolute top-3 left-3 font-display text-base font-semibold text-ink-900">
          {name}
        </span>
      )}
    </div>
  );
}
