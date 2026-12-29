import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  // Next always adds <meta name="robots" content="noindex"> to this page
  // (links are still followed by default). Clearing the layout's robots
  // keeps that the only robots tag; { index: false, follow: true } here
  // would add a second one.
  robots: null,
};

export default function NotFound() {
  return (
    <Container>
      <div className="py-section">
        <h1>Page not found</h1>
        <p className="measure mt-4 text-slate-600">
          This page doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/publications" variant="secondary">
            Browse publications
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
