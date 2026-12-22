import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { cn } from "../../lib/cn";

export interface GalleryImage {
  src: string;
  alt: string;
  /** Recadrage optionnel (zoom + point focal) pour les vues de détail. */
  zoom?: number;
  focus?: string;
}

function imageStyle(image: GalleryImage): CSSProperties | undefined {
  if (!image.zoom) return undefined;
  return { transform: `scale(${image.zoom})`, transformOrigin: image.focus ?? "center" };
}

/** Galerie : image principale avec flèches + vignettes cliquables. */
export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  const go = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length);

  return (
    <div className="flex flex-col gap-3" aria-roledescription="carousel" aria-label="Photos">
      <div className="relative aspect-[6/7] overflow-hidden bg-neutral-10 md:aspect-[7/6] md:rounded-card">
        <img
          key={index}
          src={current.src}
          alt={current.alt}
          className="size-full animate-[fade-in_400ms_ease-out] object-cover transition-transform duration-500"
          style={imageStyle(current)}
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-00/50 text-neutral-00 backdrop-blur transition-colors hover:bg-neutral-00/80 hover:text-primary"
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-00/50 text-neutral-00 backdrop-blur transition-colors hover:bg-neutral-00/80 hover:text-primary"
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </>
        )}
      </div>

      <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin] md:gap-2.5">
        {images.map((image, i) => (
          <li key={i} className="w-[19%] min-w-16 shrink-0 md:w-[17.5%]">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "block aspect-square w-full overflow-hidden ring-2 transition md:rounded-lg",
                i === index ? "ring-secondary-80" : "opacity-70 ring-transparent hover:opacity-100",
              )}
            >
              <img src={image.src} alt="" loading="lazy" className="size-full object-cover" style={imageStyle(image)} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
