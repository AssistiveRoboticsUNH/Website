import Image from "next/image";
import type { Robot } from "@/data/robots";
import { cn } from "@/lib/utils";

/** Photo tiles for the lab's robots, on white so product shots sit cleanly. */
export function RobotGrid({ robots, className }: { robots: Robot[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 xl:grid-cols-6", className)}>
      {robots.map((robot) => (
        <li key={robot.slug}>
          <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-white">
            {robot.image ? (
              <Image
                src={robot.image}
                alt={`${robot.maker} ${robot.name}`}
                fill
                sizes="(min-width: 1280px) 12rem, (min-width: 1024px) 16rem, (min-width: 640px) 30vw, 45vw"
                className="object-contain p-5 mix-blend-multiply"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center bg-fog font-display text-xl font-semibold text-slate-400">
                {robot.name}
              </span>
            )}
          </div>
          <p className="mt-3 font-medium text-ink-900">{robot.name}</p>
          <p className="text-sm text-slate-600">{robot.maker}</p>
          <p className="mt-1 text-sm text-slate-600">{robot.use}</p>
        </li>
      ))}
    </ul>
  );
}
