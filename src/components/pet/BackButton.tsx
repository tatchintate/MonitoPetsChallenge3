import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * Retour posé sur la photo, en mobile uniquement : la maquette mobile de la fiche
 * n'a pas de header, la photo occupe le haut de l'écran.
 */
export default function BackButton() {
  const navigate = useNavigate();
  // Arrivée directe sur la fiche (lien partagé) : pas d'historique interne, on renvoie au catalogue.
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/category"));

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label="Back"
      className="absolute top-4 left-4 z-10 flex size-10 items-center justify-center rounded-full bg-neutral-00/50 text-neutral-00 backdrop-blur transition-colors hover:bg-neutral-00/80 hover:text-primary md:hidden"
    >
      <ChevronLeft className="size-6" aria-hidden />
    </button>
  );
}
