import { Check, Share2 } from "lucide-react";
import { useState } from "react";

/** « Share » de la maquette mobile : feuille de partage du téléphone, sinon copie du lien. */
export default function NativeShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Partage annulé par l'utilisateur : rien à faire.
    }
  };

  return (
    <button type="button" onClick={share} className="flex items-center gap-1.5 text-body font-bold text-primary">
      {copied ? <Check className="size-4 text-success" aria-hidden /> : <Share2 className="size-4" aria-hidden />}
      <span role="status">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
