import { useLocation } from "react-router-dom";
import pawIcon from "../assets/img/PateChien.png";
import Button from "../components/ui/Button";

/** Page provisoire pour les routes pas encore construites (About, Contact, blog…). */
export default function ComingSoon() {
  const { pathname } = useLocation();
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-5 py-16 text-center">
      <img src={pawIcon} alt="" className="size-12" />
      <h1 className="text-h4 font-extrabold text-primary md:text-h3">This page is coming soon</h1>
      <p className="max-w-md text-body-lg text-neutral-60">
        <code className="rounded bg-neutral-10 px-1.5 py-0.5 text-body">{pathname}</code> isn't ready yet. Meanwhile, meet
        our pets!
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button to="/" variant="outline">
          Back to home
        </Button>
        <Button to="/category">Explore Now</Button>
      </div>
    </section>
  );
}
