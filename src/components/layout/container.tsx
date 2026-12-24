import { cn } from "@/lib/utils";

/** The site's one horizontal measure: a 1280px content box inside fluid gutters. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-page px-gutter", className)}>
      {children}
    </div>
  );
}
