import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import Reveal from "./Reveal";

type Tone = "light" | "dark" | "warm" | "inverse";

interface BannerImage {
  src: string;
  alt: string;
  /** Variante recadrée pour mobile (< 768px). */
  mobileSrc?: string;
  className?: string;
}

interface BannerProps {
  tone?: Tone;
  imagePosition?: "left" | "right";
  title: ReactNode;
  subtitle?: ReactNode;
  titleAccessory?: ReactNode;
  description: ReactNode;
  /** Ajustements de la description (taille, espacement) propres à une bannière. */
  descriptionClassName?: string;
  image: BannerImage;
  actions?: ReactNode;
  headingLevel?: 1 | 2;
  className?: string;
}

const tones: Record<Tone, { root: string; panel?: string; imageShape?: string; text?: string; mobileCenter?: boolean }> = {
  light: { root: "bg-linear-to-r from-secondary-40 to-peach" },
  // Maquette mobile : texte centré.
  dark: { root: "bg-primary", panel: "bg-secondary-40", imageShape: "bg-primary-80", mobileCenter: true },
  warm: { root: "bg-apricot", panel: "bg-secondary-40", imageShape: "bg-apricot-40" },
  // Page Category. Desktop : fond crème, panneau bleu nuit côté texte, texte blanc.
  // Mobile (maquette) : texte foncé sur bandeau crème, chiots sur fond bleu nuit.
  inverse: { root: "bg-primary lg:bg-secondary-40", panel: "bg-secondary-40 lg:bg-primary", text: "lg:text-neutral-00" },
};

/**
 * Bannière encart (bannière secondaire inversée, adoption, catégorie) :
 * titre + sous-titre, texte, CTA, visuel et formes décoratives.
 */
export default function Banner({
  tone = "light",
  imagePosition = "right",
  title,
  subtitle,
  titleAccessory,
  description,
  descriptionClassName,
  image,
  actions,
  headingLevel = 2,
  className,
}: BannerProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const textOnRight = imagePosition === "left";
  const style = tones[tone];

  const text = (
    <div
      className={cn(
        "relative z-10 flex flex-col justify-center gap-4 md:gap-5",
        "px-5 pt-10 pb-8 md:px-10 lg:px-20 lg:py-14",
        textOnRight && "lg:order-2 lg:items-end lg:text-right",
        style.mobileCenter && "max-lg:items-center max-lg:text-center",
      )}
    >
      {style.panel && (
        <div
          aria-hidden
          className={cn(
            "absolute -z-10 rounded-[6rem]",
            style.panel,
            // Mobile/tablette : bandeau du haut à bord inférieur incliné.
            "inset-x-[-25%] -top-1/2 bottom-[-6%] -rotate-6",
            // Desktop (maquette) : grand carré pivoté dont la pointe arrondie
            // déborde dans la moitié image, à mi-hauteur de la bannière.
            "lg:inset-auto lg:top-[44%] lg:size-[64rem] lg:rounded-[5rem]",
            tone === "inverse"
              ? // Pointe orientée vers le bas : bord supérieur en pente douce, bord inférieur raide.
                "lg:-left-[32%] lg:origin-top-left lg:-rotate-[32deg]"
              : textOnRight
                ? "lg:-left-[13%] lg:origin-top-left lg:-rotate-[58deg]"
                : "lg:-right-[13%] lg:origin-top-right lg:rotate-[58deg]",
          )}
        />
      )}

      <Heading className={cn("flex flex-col text-primary-80", style.text)}>
        <span className={cn("flex items-center gap-3 font-extrabold", textOnRight && "lg:justify-end", style.mobileCenter && "max-lg:justify-center", "text-h3 lg:text-h1")}>
          {title}
          {titleAccessory}
        </span>
        {subtitle && (
          <span className="font-bold text-h5 lg:text-h3 xl:whitespace-nowrap">{subtitle}</span>
        )}
      </Heading>

      <p className={cn("max-w-[30rem] text-body text-neutral-80 md:text-body-lg lg:max-w-[24rem] lg:text-body", style.text, descriptionClassName)}>{description}</p>

      {actions && (
        <div
          className={cn(
            "mt-2 flex flex-wrap gap-3 md:gap-5",
            // Boutons plus compacts en mobile pour tenir côte à côte, comme dans la maquette.
            "max-md:*:h-10 max-md:*:px-5 max-md:*:text-body",
            textOnRight && "lg:justify-end",
            style.mobileCenter && "max-lg:justify-center",
          )}
        >
          {actions}
        </div>
      )}
    </div>
  );

  const visual = (
    <div
      className={cn(
        "relative flex items-end justify-center",
        "min-h-56 pt-6 md:min-h-80 lg:min-h-[23.5rem] lg:pt-0",
        textOnRight && "lg:order-1",
      )}
    >
      {style.imageShape && (
        <div
          aria-hidden
          className={cn(
            "absolute -bottom-1/2 h-full w-[140%] rounded-tl-[6rem]",
            style.imageShape,
            textOnRight ? "-left-1/4 rotate-[28deg]" : "-right-1/4 -rotate-[28deg]",
          )}
        />
      )}
      <picture className="relative z-20 flex size-full items-end justify-center">
        {image.mobileSrc && <source media="(min-width: 768px)" srcSet={image.src} />}
        <img
          src={image.mobileSrc ?? image.src}
          alt={image.alt}
          className={cn("max-h-full w-full max-w-[36rem] object-contain object-bottom", image.className)}
        />
      </picture>
    </div>
  );

  return (
    <section className={cn("container-page py-6 md:py-10", className)}>
      <Reveal className={cn("relative isolate grid overflow-hidden rounded-banner lg:grid-cols-2", style.root)}>
        {text}
        {visual}
      </Reveal>
    </section>
  );
}
