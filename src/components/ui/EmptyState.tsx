import type { ReactNode } from "react";
import pawIcon from "../../assets/img/PateChien.png";
import { cn } from "../../lib/cn";

interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** État vide (aucun résultat, fiche introuvable…). */
export default function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-banner bg-secondary-40 px-6 py-14 text-center",
        className,
      )}
    >
      <img src={pawIcon} alt="" className="size-10 opacity-80" />
      <h2 className="text-h5 font-bold text-primary">{title}</h2>
      {description && <p className="max-w-md text-body-lg text-neutral-80">{description}</p>}
      {action}
    </div>
  );
}
