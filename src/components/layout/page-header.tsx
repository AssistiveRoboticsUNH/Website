import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

/**
 * Interior page opening. With `aside` (usually a photo) the header splits 7/5
 * so the lead never sits beside an empty half-page. Without one, `meta` sits
 * right-aligned on the title's baseline row from md.
 */
export function PageHeader({
  title,
  lead,
  meta,
  aside,
  bordered = true,
}: {
  title: string;
  lead?: string;
  meta?: React.ReactNode;
  aside?: React.ReactNode;
  /** The rule under the header; off where the first section opens with its own heading. */
  bordered?: boolean;
}) {
  return (
    <Container>
      <div
        className={cn(
          "pt-block pb-block",
          bordered && "border-b border-line",
          aside
            ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-12"
            : "md:flex md:items-end md:justify-between md:gap-12",
        )}
      >
        <div className={aside ? "lg:col-span-7" : undefined}>
          <h1>{title}</h1>
          {lead && (
            <p className="measure-lead mt-4 text-lg leading-relaxed text-slate-600">{lead}</p>
          )}
          {meta && aside && <p className="label mt-4">{meta}</p>}
        </div>
        {meta && !aside && <p className="label mt-4 shrink-0 md:mt-0 md:pb-1 md:text-right">{meta}</p>}
        {aside && <div className="mt-10 lg:col-span-5 lg:mt-0">{aside}</div>}
      </div>
    </Container>
  );
}
