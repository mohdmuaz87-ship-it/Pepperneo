import type { ReactNode } from "react";
import { getBrandName } from "@/lib/facts";
import { RipeningLine } from "./RipeningLine";

type HeroProps = {
  /** Page H1 — kept as the real heading for SEO. */
  h1: string;
  intro?: string;
  children?: ReactNode;
  /** When false, brand wordmark is omitted (inner pages). Default true for landing. */
  brandFirst?: boolean;
  lang?: "en" | "ms";
};

/**
 * Full-bleed first viewport: brand (optional), one headline, one line, CTAs.
 * Colour + ripening motif stand in until product photography is ready.
 */
export function Hero({
  h1,
  intro,
  children,
  brandFirst = true,
  lang = "en",
}: HeroProps) {
  const brand = getBrandName();

  return (
    <section className="surface-hero relative min-h-[min(92vh,52rem)]">
      <div className="hero-orb pointer-events-none absolute left-[8%] top-[18%] h-24 w-24 rounded-full bg-honey/25 blur-2xl lg:h-36 lg:w-36" />
      <div className="mx-auto flex min-h-[min(92vh,52rem)] max-w-6xl flex-col justify-end px-4 pb-28 pt-24 lg:px-6 lg:pb-20 lg:pt-28">
        <div className="max-w-3xl">
          {brandFirst ? (
            <p className="motion-rise mb-5 flex items-center gap-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              <RipeningLine size="lg" onDark />
              <span>{brand}</span>
            </p>
          ) : (
            <div className="motion-rise mb-6">
              <RipeningLine size="md" onDark />
            </div>
          )}

          <h1 className="motion-rise motion-rise-delay-1 font-heading text-2xl text-white/95 sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
            {h1}
          </h1>

          {intro ? (
            <p className="motion-rise motion-rise-delay-2 mt-5 max-w-[38rem] text-lg text-white/85">
              {intro}
            </p>
          ) : null}

          {children ? (
            <div className="motion-rise motion-rise-delay-3 mt-8 flex flex-wrap gap-3">
              {children}
            </div>
          ) : null}

          {lang === "ms" ? (
            <p className="sr-only">Pepperneo, jenama kerja</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
