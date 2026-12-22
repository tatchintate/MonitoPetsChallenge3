import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { cn } from "../../lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** Garde le label pour les lecteurs d'écran mais le masque visuellement. */
  hideLabel?: boolean;
  error?: string;
  iconLeft?: ReactNode;
  shape?: "pill" | "rounded";
  containerClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

/** Champ texte avec label au-dessus, états focus et erreur (bordure rouge + message). */
export default function Input({
  label,
  hideLabel = false,
  error,
  iconLeft,
  shape = "rounded",
  containerClassName,
  className,
  id,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      <label htmlFor={inputId} className={cn("text-body font-semibold text-neutral-80", hideLabel && "sr-only")}>
        {label}
      </label>
      <div className="relative">
        {iconLeft && (
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-neutral-60" aria-hidden>
            {iconLeft}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-11 w-full border bg-neutral-00 px-4 text-body text-neutral-100 placeholder:text-neutral-60",
            "transition-colors outline-none focus:border-primary focus:ring-2 focus:ring-primary/15",
            shape === "pill" ? "rounded-full" : "rounded-lg",
            error ? "border-error focus:border-error focus:ring-error/15" : "border-neutral-20",
            iconLeft != null && "pl-11",
            className,
          )}
          {...rest}
        />
      </div>
      {error && (
        <p id={errorId} className="text-body-sm font-medium text-error-80">
          {error}
        </p>
      )}
    </div>
  );
}
