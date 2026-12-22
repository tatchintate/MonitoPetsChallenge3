import sellers from "../../assets/img/PetsSeller.webp";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

export default function SellersSection() {
  return (
    <Section
      title={
        <>
          <span className="text-body-lg font-medium text-neutral-100 md:text-h5">Proud to be part of </span>
          Pet Sellers
        </>
      }
      action={{ label: "View all our sellers", to: "/sellers" }}
    >
      <Reveal className="-mx-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
        <img
          src={sellers}
          alt="Partner brands: Sheba, Whiskas, Bakers, Felix, Good Boy, Butcher's, Pedigree"
          loading="lazy"
          className="w-full min-w-[45rem]"
          width={1180}
          height={114}
        />
      </Reveal>
    </Section>
  );
}
