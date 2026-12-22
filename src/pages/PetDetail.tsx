import { HeartPulse, MessageCircle, ShieldCheck } from "lucide-react";
import frame2 from "../assets/img/Frame2.webp";
import { useParams } from "react-router-dom";
import heroDogs from "../assets/img/HeroDogsImage.webp";
import frame1 from "../assets/img/Frame1.webp";
import womanDog from "../assets/img/WomanDog.webp";
import womanDog2 from "../assets/img/WomanDog2.webp";
import womanDogMobile from "../assets/img/WomandogMobile.webp";
import CustomerCarousel, { type CustomerPhoto } from "../components/pet/CustomerCarousel";
import Gallery, { type GalleryImage } from "../components/pet/Gallery";
import ShareLinks from "../components/pet/ShareLinks";
import Badge from "../components/ui/Badge";
import Breadcrumb from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import ProductCard from "../components/ui/ProductCard";
import Section from "../components/ui/Section";
import { findPet, pets } from "../data/pets";
import type { Pet } from "../data/types";
import { useCurrency } from "../lib/currency";
import { formatAge, formatDate, yesNo } from "../lib/format";

// À remplacer par les vraies photos clients de la maquette.
const CUSTOMER_PHOTOS: CustomerPhoto[] = [
  { src: womanDog2, alt: "A customer lifting her French bulldog" },
  { src: womanDogMobile, alt: "A customer holding her corgi" },
  { src: frame1, alt: "A happy Pomeranian running in the grass" },
  { src: womanDog, alt: "A customer laughing with her corgi" },
  { src: heroDogs, alt: "Five puppies adopted by our customers" },
  { src: frame2, alt: "A Samoyed waiting for its dinner" },
];

/** Une seule photo par animal pour l'instant : les vignettes suivantes sont des vues de détail recadrées. */
function galleryFor(pet: Pet): GalleryImage[] {
  const crops = [
    {},
    { zoom: 1.3, focus: "50% 35%" },
    { zoom: 1.25, focus: "30% 70%" },
    { zoom: 1.25, focus: "70% 70%" },
    { zoom: 1.2, focus: "50% 100%" },
    { zoom: 1.4, focus: "50% 50%" },
  ];
  return crops.map((crop, index) => ({ src: pet.image, alt: `${pet.breed} — photo ${index + 1}`, ...crop }));
}

/** 4 suggestions de races différentes, en privilégiant la même taille. */
function relatedPets(pet: Pet): Pet[] {
  const others = pets.filter((candidate) => candidate.breed !== pet.breed);
  const ordered = [...others.filter((c) => c.size === pet.size), ...others.filter((c) => c.size !== pet.size)];
  const seen = new Set<string>();
  return ordered.filter((candidate) => !seen.has(candidate.breed) && seen.add(candidate.breed)).slice(0, 4);
}

export default function PetDetail() {
  const { id } = useParams();
  const { format } = useCurrency();
  const pet = findPet(id);

  if (!pet) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="We couldn't find this pet"
          description="It may have found a new home already. Take a look at our other puppies!"
          action={<Button to="/category">See all puppies</Button>}
        />
      </div>
    );
  }

  const crumbs = [
    { label: "Home", to: "/" },
    { label: pet.species, to: "/category" },
    { label: `${pet.size} ${pet.species}`, to: `/category?size=${pet.size}` },
    { label: pet.breed },
  ];

  const specs: Array<[string, string]> = [
    ["SKU", pet.sku],
    ["Gender", pet.gender],
    ["Age", formatAge(pet.ageMonths)],
    ["Size", pet.size],
    ["Color", pet.color],
    ["Vaccinated", yesNo(pet.vaccinated)],
    ["Dewormed", yesNo(pet.dewormed)],
    ["Cert", pet.cert],
    ["Microchip", yesNo(pet.microchip)],
    ["Location", pet.location],
    ["Published Date", formatDate(pet.publishedAt)],
    ["Additional Information", pet.additionalInfo],
  ];

  return (
    <>
      {/* Mobile : fil d'Ariane en haut de page ; desktop : dans la carte, au-dessus du SKU (maquette). */}
      <div className="container-page pt-6 lg:hidden">
        <Breadcrumb items={crumbs} />
      </div>

      <section className="container-page mt-6">
        <div className="grid grid-cols-1 gap-8 rounded-banner border border-neutral-10 p-4 md:p-6 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-10 lg:p-8">
          <div className="flex min-w-0 flex-col gap-5">
            <Gallery images={galleryFor(pet)} />
            {/* Maquette : un seul bandeau beige regroupant les deux garanties. */}
            <ul className="flex flex-col gap-3 rounded-card bg-secondary-40 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <li>
                <Badge variant="trust" icon={<HeartPulse className="size-5 shrink-0 text-error" aria-hidden />} className="bg-transparent p-0 text-body-sm">
                  100% health guarantee for pets
                </Badge>
              </li>
              <li>
                <Badge variant="trust" icon={<ShieldCheck className="size-5 shrink-0 text-warning" aria-hidden />} className="bg-transparent p-0 text-body-sm">
                  100% guarantee of pet identification
                </Badge>
              </li>
            </ul>
            <ShareLinks title={`${pet.breed} — Monito`} />
          </div>

          <div className="flex flex-col gap-5">
            <Breadcrumb items={crumbs} className="hidden lg:block" />
            <div>
              <p className="text-body text-neutral-60">SKU {pet.sku}</p>
              <h1 className="mt-1 text-h5 font-bold text-neutral-100 md:text-h4">{pet.breed}</h1>
              <p className="mt-1 text-h6 font-bold text-primary md:text-h5">{format(pet.priceVnd)}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button to="#contact">Contact us</Button>
              <Button to="#contact" variant="outline" iconLeft={<MessageCircle className="size-5" aria-hidden />}>
                Chat with Monito
              </Button>
            </div>

            <dl className="divide-y divide-neutral-10 text-body">
              {specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[minmax(7rem,40%)_1fr] gap-3 px-2 py-2.5">
                  <dt className="text-neutral-60">{label}</dt>
                  <dd className="flex gap-1 text-neutral-60">
                    <span aria-hidden>:</span>
                    {/* « Additional Information » : une phrase par ligne, comme dans la maquette. */}
                    <span className="flex flex-col">
                      {value.split(/(?<=\.)\s+/).map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Section title="Our lovely customer">
        <CustomerCarousel photos={CUSTOMER_PHOTOS} />
      </Section>

      <Section eyebrow="What's new?" title="See More Puppies">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-5">
          {relatedPets(pet).map((related) => (
            <ProductCard key={related.id} item={related} to={`/pets/${related.id}`} />
          ))}
        </div>
      </Section>
    </>
  );
}
