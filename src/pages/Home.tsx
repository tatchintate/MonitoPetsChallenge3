import { CirclePlay } from "lucide-react";
import pawIcon from "../assets/img/PateChien.png";
import handPaw from "../assets/img/PateMain.webp";
import womanDog from "../assets/img/WomanDog.webp";
import womanDog2 from "../assets/img/WomanDog2.webp";
import Hero from "../components/home/Hero";
import KnowledgeSection from "../components/home/KnowledgeSection";
import PetsSection from "../components/home/PetsSection";
import ProductsSection from "../components/home/ProductsSection";
import SellersSection from "../components/home/SellersSection";
import Banner from "../components/ui/Banner";
import Button from "../components/ui/Button";

const INTRO =
  "Having a pet means you have more joy, a new friend, a happy person who will always be with you to have fun. We have 200+ different pets that can meet your needs!";

function BannerActions({ order = "intro-first" }: { order?: "intro-first" | "explore-first" }) {
  const intro = (
    <Button to="/about" variant="outline" iconRight={<CirclePlay className="size-5" aria-hidden />}>
      View Intro
    </Button>
  );
  const explore = <Button to="/category">Explore Now</Button>;
  return order === "intro-first" ? (
    <>
      {intro}
      {explore}
    </>
  ) : (
    <>
      {explore}
      {intro}
    </>
  );
}

export default function Home() {
  return (
    <>
      <Hero
        title="One More Friend"
        subtitle="Thousands More Fun!"
        description={INTRO}
        image={{ src: womanDog, alt: "Smiling woman holding a corgi" }}
        actions={<BannerActions />}
      />

      <PetsSection />

      <Banner
        tone="dark"
        imagePosition="left"
        title="One More Friend"
        subtitle="Thousands More Fun!"
        description={INTRO}
        image={{ src: womanDog2, alt: "Woman lifting her French bulldog" }}
        actions={<BannerActions />}
      />

      <ProductsSection />
      <SellersSection />

      <Banner
        tone="warm"
        title="Adoption"
        // Absente de la maquette mobile.
        className="hidden md:block"
        titleAccessory={<img src={pawIcon} alt="" className="size-8 md:size-10" />}
        subtitle="We Need Help. So Do They."
        description={
          <>
            Adopt a pet and give it a home,
            <br className="hidden lg:inline" /> it will love you back unconditionally.
          </>
        }
        descriptionClassName="lg:mb-5 lg:text-body-sm"
        image={{ src: handPaw, alt: "A hand holding a dog's paw", className: "lg:h-full lg:w-auto" }}
        actions={<BannerActions order="explore-first" />}
      />

      <KnowledgeSection />
    </>
  );
}
