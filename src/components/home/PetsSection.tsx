import { featuredPets } from "../../data/pets";
import ProductCard from "../ui/ProductCard";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

export default function PetsSection() {
  return (
    <Section eyebrow="What's new?" title="Take A Look At Some Of Our Pets" action={{ label: "View more", to: "/category" }}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-5">
        {featuredPets.map((pet, index) => (
          <Reveal key={pet.id} delay={(index % 4) * 0.06}>
            <ProductCard item={pet} to={`/pets/${pet.id}`} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
