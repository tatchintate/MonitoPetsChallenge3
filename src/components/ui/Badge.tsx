import type { ReactNode } from "react";
import giftIcon from "../../assets/img/Products/Cadeau.png";
import { cn } from "../../lib/cn";

type Variant = "gift" | "info" | "trust";

interface BadgeProps {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const variants: Record<Variant, string> = {
  gift: "gap-2 rounded-lg bg-secondary-40 px-2.5 py-1.5 text-body-sm font-bold text-primary",
  info: "w-fit rounded-full bg-info px-2.5 py-0.5 text-[0.625rem] leading-4 font-bold text-primary-80",
  trust: "gap-2.5 rounded-lg bg-secondary-40 px-3 py-2.5 text-body font-bold text-primary",
};

/** Badge : cadeau (cartes produit), info (« Pet knowledge »), confiance (fiche produit). */
export default function Badge({ variant = "info", icon, children, className }: BadgeProps) {
  const resolvedIcon = icon ?? (variant === "gift" ? <img src={giftIcon} alt="" className="size-5" /> : null);
  return (
    <span className={cn("inline-flex items-center", variants[variant], className)}>
      {resolvedIcon}
      {children}
    </span>
  );
}
