import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import Reveal from "./Reveal";

type Tone = "light" | "dark" | "warm";

interface BannerImage {
  src: string;
  alt: string;
  /** Variante recadrée pour mobile (< 768px). */
  mobileSrc?: string;
  className?: string;
}

interface BannerProps {
  /** `hero` : pleine largeur, coins arrondis en bas. `card` : encart arrondi dans le conteneur. */
  variant?: "hero" | "card";
  tone?: Tone;
  imagePosition?: "left" | "right";
  title: ReactNode;
  subtitle?: ReactNode;
  titleAccessory?: ReactNode;
  description: ReactNode;
  image: BannerImage;
  actions?: ReactNode;
  headingLevel?: 1 | 2;
  className?: string;
}

const tones: Record<Tone, { root: string; panel?: string; imageShape?: string }> = {
  light: { root: "bg-linear-to-r from-secondary-40 to-peach" },
  dark: { root: "bg-primary", panel: "bg-secondary-40", imageShape: "bg-primary-80" },
  warm: { root: "bg-secondary-80", panel: "bg-linear-to-r from-secondary-40 to-peach", imageShape: "bg-secondary" },
};

/**
 * Bannière générique (hero, bannière secondaire inversée, adoption) :
 * titre + sous-titre, texte, CTA, visuel et formes décoratives.
 */
export default function Banner({
  variant = "card",
  tone = "light",
  imagePosition = "right",
  title,
  subtitle,
  titleAccessory,
  description,
  image,
  actions,
  headingLevel = 2,
  className,
}: BannerProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const isHero = variant === "hero";
  const textOnRight = imagePosition === "left";
  const style = tones[tone];

  const text = (
    <div
      className={cn(
        "relative z-10 flex flex-col justify-center gap-4 md:gap-5",
        isHero ? "pt-10 md:py-16" : "px-5 pt-10 pb-8 md:px-10 lg:px-14 lg:py-14",
        textOnRight && "lg:order-2 lg:items-end lg:text-right",
      )}
    >
      {style.panel && (
        <div
          aria-hidden
          className={cn(
            "absolute -z-10 rounded-[6rem]",
            style.panel,
            // Mobile/tablette : bandeau du haut à bord inférieur incliné. Desktop : forme pivotée côté texte.
            "inset-x-[-25%] -top-1/2 bottom-[-6%] -rotate-6",
            textOnRight
              ? "lg:inset-x-auto lg:top-[-35%] lg:bottom-[-35%] lg:-right-1/4 lg:left-[8%] lg:rotate-[25deg]"
              : "lg:inset-x-auto lg:top-[-35%] lg:bottom-[-35%] lg:-left-1/4 lg:right-[8%] lg:-rotate-[25deg]",
          )}
        />
      )}

      <Heading className="flex flex-col text-primary-80">
        <span className={cn("flex items-center gap-3 font-extrabold", textOnRight && "lg:justify-end", isHero ? "text-h3 md:text-h1 lg:text-display" : "text-h3 lg:text-h1")}>
          {title}
          {titleAccessory}
        </span>
        {subtitle && (
          <span className={cn("font-bold", isHero ? "text-h5 md:text-h3 lg:text-h2" : "text-h5 lg:text-h3")}>{subtitle}</span>
        )}
      </Heading>

      <p className="max-w-[30rem] text-body text-neutral-80 md:text-body-lg">{description}</p>

      {actions && <div className={cn("mt-2 flex flex-wrap gap-3 md:gap-5", textOnRight && "lg:justify-end")}>{actions}</div>}
    </div>
  );

  const visual = (
    <div
      className={cn(
        "relative flex items-end justify-center",
        isHero ? "h-[22rem] md:h-[30rem] lg:h-[37.5rem]" : "min-h-56 pt-6 md:min-h-80 lg:min-h-[23.5rem] lg:pt-0",
        textOnRight && "lg:order-1",
      )}
    >
      {isHero ? (
        <>
          <div aria-hidden className="absolute top-[38%] left-[8%] h-[115%] w-[62%] rotate-[10deg] rounded-[6rem] bg-primary" />
          <div aria-hidden className="absolute top-[42%] left-[14%] size-[110%] rotate-[25deg] rounded-[6rem] bg-secondary" />
          <div aria-hidden className="absolute top-[22%] left-[10%] size-3 rotate-45 rounded-sm bg-secondary" />
          <div aria-hidden className="absolute top-[26%] left-[13%] size-4 rotate-[64deg] rounded-sm bg-primary-80" />
          <div aria-hidden className="absolute top-[18%] left-[16%] size-5 rotate-[25deg] rounded-sm bg-secondary-80" />
        </>
      ) : (
        style.imageShape && (
          <div
            aria-hidden
            className={cn(
              "absolute -bottom-1/2 h-full w-[140%] rounded-tl-[6rem]",
              style.imageShape,
              textOnRight ? "-left-1/4 rotate-[28deg]" : "-right-1/4 -rotate-[28deg]",
            )}
          />
        )
      )}
      <picture className="relative z-10 flex size-full items-end justify-center">
        {image.mobileSrc && <source media="(min-width: 768px)" srcSet={image.src} />}
        <img
          src={image.mobileSrc ?? image.src}
          alt={image.alt}
          className={cn("max-h-full w-full max-w-[36rem] object-contain object-bottom", image.className)}
        />
      </picture>
    </div>
  );

  if (isHero) {
    return (
      <section className={cn("relative isolate -mt-20 overflow-hidden rounded-b-[2.5rem] pt-20", style.root, className)}>
        <div aria-hidden className="absolute -top-24 -left-20 -z-10 size-80 rotate-[25deg] rounded-[6rem] bg-secondary-60/70" />
        <Reveal className="container-page grid md:grid-cols-2 md:items-center">
          {text}
          {visual}
        </Reveal>
      </section>
    );
  }

  return (
    <section className={cn("container-page py-6 md:py-10", className)}>
      <Reveal className={cn("relative isolate grid overflow-hidden rounded-banner lg:grid-cols-2", style.root)}>
        {text}
        {visual}
      </Reveal>
    </section>
  );
}
