import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  /** Pastille de couleur affichée avant le label (valeur CSS `background`). */
  swatch?: string;
  type?: "checkbox" | "radio";
}

/** Case à cocher (ou bouton radio via `type="radio"`) avec label cliquable. */
export default function Checkbox({ label, swatch, type = "checkbox", className, ...rest }: CheckboxProps) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-2.5 text-body text-neutral-100", className)}>
      <input
        type={type}
        className="size-4 shrink-0 cursor-pointer accent-primary disabled:cursor-not-allowed"
        {...rest}
      />
      {swatch && (
        <span className="size-4 shrink-0 rounded-full border border-neutral-20" style={{ background: swatch }} aria-hidden />
      )}
      {label}
    </label>
  );
}
