import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** No accent color, no lift, no scale (docs/DESIGN.md §6). */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900",
  {
    variants: {
      variant: {
        primary: "bg-ink-900 text-white hover:bg-ink-800",
        secondary: "border border-line text-ink-900 hover:border-ink-700",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonLinkProps = VariantProps<typeof buttonVariants> & {
  href: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function ButtonLink({
  href,
  external,
  variant,
  className,
  children,
}: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant }), className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
