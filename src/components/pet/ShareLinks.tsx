import { Share2 } from "lucide-react";
import facebook from "../../assets/img/FacebookLogo.png";
import instagram from "../../assets/img/InstagramLogo.png";
import twitter from "../../assets/img/TwitterLogo.png";
import youtube from "../../assets/img/YouTubeLogo.png";

/**
 * Bloc « Share: » de la maquette : icônes grises.
 * Facebook et Twitter partagent la page ; Instagram et YouTube n'ont pas de
 * partage par lien, ils mènent donc aux comptes Monito.
 */
export default function ShareLinks({ title }: { title: string }) {
  const url = encodeURIComponent(window.location.href);
  const links = [
    { label: "Share on Facebook", icon: facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: "Share on Twitter", icon: twitter, href: `https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(title)}` },
    { label: "Monito on Instagram", icon: instagram, href: "https://www.instagram.com" },
    { label: "Monito on YouTube", icon: youtube, href: "https://www.youtube.com" },
  ];

  return (
    <div className="flex items-center gap-5">
      <span className="flex items-center gap-2 text-body font-bold text-primary">
        <Share2 className="size-5" aria-hidden />
        Share:
      </span>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="opacity-40 transition hover:opacity-100"
        >
          <img src={link.icon} alt="" className="size-5" />
        </a>
      ))}
    </div>
  );
}
