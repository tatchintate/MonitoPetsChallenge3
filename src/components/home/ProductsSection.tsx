import { products } from "../../data/products";
import ProductCard from "../ui/ProductCard";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

export default function ProductsSection() {
  return (
    <Section
      eyebrow="Hard to choose right products for your pets?"
      title="Our Products"
      action={{ label: "View more", to: "/category" }}
      // Absente de la maquette mobile.
      className="hidden md:block"
    >
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-5">
        {products.map((product, index) => (
          <Reveal key={product.id} delay={(index % 4) * 0.06}>
            <ProductCard item={product} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
