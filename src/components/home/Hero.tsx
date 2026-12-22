import type { ReactNode } from "react";
import Reveal from "../ui/Reveal";

interface HeroProps {
  title: ReactNode;
  subtitle: ReactNode;
  description: ReactNode;
  image: { src: string; alt: string };
  actions?: ReactNode;
}

/**
 * Hero de la page d'accueil, calé sur la maquette (cadre 1440 × 700) :
 * texte à gauche, photo détourée posée en bas à droite sur deux formes
 * pivotées (bleu nuit + beige) et quelques confettis.
 * Les formes du visuel sont en % d'un canevas au ratio 590 × 620 :
 * la composition garde ses proportions à toutes les tailles.
 */
export default function Hero({ title, subtitle, description, image, actions }: HeroProps) {
  return (
    <section id="about" className="relative isolate -mt-20 overflow-hidden rounded-b-[2.5rem] bg-linear-to-r from-secondary-40 to-peach pt-20">
      {/* Forme beige derrière le logo */}
      <div
        aria-hidden
        className="absolute -top-[19.5rem] -left-24 -z-10 size-[25rem] rotate-[25deg] rounded-[6rem] bg-secondary"
      />
      {/* Forme claire en bas à gauche */}
      <div
        aria-hidden
        className="absolute top-[85%] left-[16%] -z-10 hidden size-72 rotate-[25deg] rounded-[4rem] bg-secondary/25 lg:block"
      />

      <Reveal className="container-page grid lg:grid-cols-2">
        <div className="relative z-10 flex flex-col gap-5 pt-10 md:pt-14 lg:pt-27">
          <h1 className="flex flex-col text-primary-80">
            <span className="relative w-fit font-extrabold text-h3 md:text-h1 lg:text-display">
              <span
                aria-hidden
                className="absolute -top-2 -left-3 -z-10 size-10 rotate-[25deg] rounded-xl bg-secondary-60 md:-top-3 md:size-14 lg:size-16 lg:rounded-[1.25rem]"
              />
              {title}
            </span>
            <span className="font-bold text-h5 md:text-h3 lg:text-h2">{subtitle}</span>
          </h1>
          <p className="max-w-[30rem] text-body text-neutral-80 md:text-body-lg">{description}</p>
          {actions && <div className="mt-2 flex flex-wrap gap-3 md:mt-4 md:gap-5">{actions}</div>}
        </div>

        <div className="relative mt-6 aspect-[590/620] w-full max-w-[28rem] justify-self-center self-end lg:mt-0 lg:max-w-none">
          <div aria-hidden className="absolute top-[25.6%] left-[21%] aspect-square w-[108%] origin-top-left rotate-[26deg] rounded-[6rem] bg-secondary" />
          <div aria-hidden className="absolute top-[33%] left-[10.7%] h-[145%] w-[61%] origin-top-left rotate-[20deg] rounded-[6rem] bg-primary" />
          <div aria-hidden className="absolute top-[12.6%] left-[7.8%] size-2.5 rotate-[20deg] rounded-[3px] bg-secondary-60 md:size-3.5" />
          <div aria-hidden className="absolute top-[22.6%] left-[4.7%] size-5 rotate-[25deg] rounded-md bg-secondary md:size-7.5" />
          <div aria-hidden className="absolute top-[23.5%] left-[3.7%] size-4 rotate-45 rounded-[4px] bg-primary md:size-5.5" />
          <img
            src={image.src}
            alt={image.alt}
            width={480}
            height={600}
            className="absolute bottom-0 left-[3.7%] h-[96.8%] w-auto max-w-none"
          />
        </div>
      </Reveal>
    </section>
  );
}
