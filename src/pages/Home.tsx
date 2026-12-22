import { CirclePlay } from "lucide-react";
import pawIcon from "../assets/img/PateChien.png";
import handPaw from "../assets/img/PateMain.webp";
import womanDog from "../assets/img/WomanDog.webp";
import womanDogMobile from "../assets/img/WomandogMobile.webp";
import womanDog2 from "../assets/img/WomanDog2.webp";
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
      <Banner
        variant="hero"
        headingLevel={1}
        title="One More Friend"
        subtitle="Thousands More Fun!"
        description={INTRO}
        image={{ src: womanDog, mobileSrc: womanDogMobile, alt: "Smiling woman holding a corgi" }}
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
        titleAccessory={<img src={pawIcon} alt="" className="size-8 md:size-10" />}
        subtitle="We Need Help. So Do They."
        description="Adopt a pet and give it a home, it will love you back unconditionally."
        image={{ src: handPaw, alt: "A hand holding a dog's paw" }}
        actions={<BannerActions order="explore-first" />}
      />

      <KnowledgeSection />
    </>
  );
}
