import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface DropdownOption<T extends string> {
  value: T;
  label: ReactNode;
}

interface DropdownProps<T extends string> {
  /** Nom accessible du menu (ex. « Currency », « Sort by »). */
  label: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  /** Préfixe affiché dans le bouton, ex. « Sort by: ». */
  prefix?: ReactNode;
  variant?: "ghost" | "field";
  align?: "left" | "right";
  /** Classes du menu déroulant (ex. alignement différent selon l'écran). */
  menuClassName?: string;
  className?: string;
}

/** Menu déroulant accessible (clavier : flèches, Entrée, Échap) — devise, tri… */
export default function Dropdown<T extends string>({
  label,
  value,
  options,
  onChange,
  prefix,
  variant = "ghost",
  align = "left",
  menuClassName,
  className,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const choose = (next: T) => {
    onChange(next);
    close();
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(index + 1) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          "flex h-10 items-center gap-1.5 rounded-full px-3 text-body font-bold text-primary transition-colors",
          variant === "ghost" ? "hover:bg-primary/5" : "border border-neutral-20 bg-neutral-00 pr-2 pl-4 hover:border-neutral-40",
        )}
      >
        {prefix && <span className="font-medium text-neutral-60">{prefix}</span>}
        {selected?.label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          onKeyDown={onListKeyDown}
          className={cn(
            "absolute top-full z-50 mt-2 min-w-full rounded-card bg-neutral-00 py-1.5 shadow-card ring-1 ring-neutral-10",
            align === "right" ? "right-0" : "left-0",
            menuClassName,
          )}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                tabIndex={-1}
                onClick={() => choose(option.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    choose(option.value);
                  }
                }}
                className={cn(
                  "cursor-pointer px-4 py-2 text-body whitespace-nowrap outline-none hover:bg-secondary-40 focus:bg-secondary-40",
                  isSelected ? "font-bold text-primary" : "text-neutral-80",
                )}
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
