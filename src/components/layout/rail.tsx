import { cn } from "@/lib/utils";

/**
 * A dated list grouped under a short label (a year, "News"). Phones and
 * tablets stack the label over the list; from lg the label moves into a
 * two-column rail on the 12-column grid and stays in view while its list
 * scrolls, so the list itself gets the full remaining width.
 */
export function Rail({
  as: Tag = "section",
  label,
  id,
  labelledBy,
  className,
  labelClassName,
  children,
}: {
  /** `div` when the rail sits inside a section of its own. */
  as?: "section" | "div";
  label: React.ReactNode;
  id?: string;
  labelledBy?: string;
  className?: string;
  /** Top padding that lines the label up with the first row of the list. */
  labelClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-24 lg:grid lg:grid-cols-12 lg:gap-x-12", className)}
    >
      <div className="lg:col-span-2">
        <div className={cn("lg:sticky lg:top-24", labelClassName)}>{label}</div>
      </div>
      <div className="min-w-0 lg:col-span-10">{children}</div>
    </Tag>
  );
}
