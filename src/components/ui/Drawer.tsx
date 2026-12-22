import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import Button from "./Button";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Panneau latéral modal basé sur <dialog> (piège du focus, touche Échap et fond natifs).
 * Utilisé pour les filtres en mobile.
 */
export default function Drawer({ open, onClose, title, children, footer }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(22rem,90vw)] bg-neutral-00 p-0 text-neutral-100 shadow-card backdrop:bg-neutral-100/40"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-neutral-10 px-5 py-4">
          <h2 id={titleId} className="text-h5 font-bold text-primary">
            {title}
          </h2>
          <Button variant="ghost" size="icon" aria-label="Close" onClick={onClose}>
            <X className="size-5" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <div className="border-t border-neutral-10 px-5 py-4">{footer}</div>}
      </div>
    </dialog>
  );
}
