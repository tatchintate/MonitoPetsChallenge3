import { useRef, useState } from "react";
import { cn } from "../../lib/cn";

export interface CustomerPhoto {
  src: string;
  alt: string;
}

/** Carrousel « Our lovely customer » : la dernière photo visible est coupée pour inviter à défiler, points de pagination dessous. */
export default function CustomerCarousel({ photos }: { photos: CustomerPhoto[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const slideWidth = () => {
    const first = trackRef.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 20 : 1;
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    // En bout de piste, on active le dernier point même si la dernière photo n'est pas alignée à gauche.
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    setActive(atEnd ? photos.length - 1 : Math.min(photos.length - 1, Math.round(track.scrollLeft / slideWidth())));
  };

  const goTo = (index: number) => trackRef.current?.scrollTo({ left: index * slideWidth(), behavior: "smooth" });

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] md:mx-0 md:px-0"
      >
        {photos.map((photo) => (
          <li key={photo.src} className="w-[60%] shrink-0 snap-start sm:w-[40%] lg:w-[calc((100%-80px)/4.6)]">
            <div className="aspect-[3/4] overflow-hidden rounded-card bg-linear-to-b from-secondary-40 to-peach">
              <img src={photo.src} alt={photo.alt} loading="lazy" className="size-full object-cover object-top" />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-center gap-2">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === active}
            className={cn("h-2 rounded-full transition-all", index === active ? "w-6 bg-primary" : "w-2 bg-neutral-20")}
          />
        ))}
      </div>
    </div>
  );
}
