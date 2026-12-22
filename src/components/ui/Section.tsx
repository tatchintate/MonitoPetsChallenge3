import { ChevronRight } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import Button from "./Button";
import Reveal from "./Reveal";

interface SectionProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Lien « View more > » : à droite du titre en desktop, pleine largeur sous le contenu en mobile. */
  action?: { label: string; to: string };
  children: ReactNode;
  className?: string;
}

/** Section de page : eyebrow + titre + lien d'action, puis contenu. */
export default function Section({ eyebrow, title, action, children, className }: SectionProps) {
  const headingId = useId();

  const actionButton = (extraClass: string) =>
    action && (
      <Button
        to={action.to}
        variant="outline"
        size="sm"
        iconRight={<ChevronRight className="size-4" aria-hidden />}
        className={extraClass}
      >
        {action.label}
      </Button>
    );

  return (
    <section aria-labelledby={headingId} className={cn("container-page py-10 md:py-14", className)}>
      <Reveal className="mb-6 flex items-end justify-between gap-4 md:mb-7">
        <div>
          {eyebrow && <p className="text-body-lg font-medium text-neutral-100">{eyebrow}</p>}
          <h2 id={headingId} className="text-h5 font-bold text-primary md:text-h4">
            {title}
          </h2>
        </div>
        <div className="hidden md:block">{actionButton("")}</div>
      </Reveal>

      {children}

      {action && <div className="mt-6 md:hidden">{actionButton("w-full")}</div>}
    </section>
  );
}
