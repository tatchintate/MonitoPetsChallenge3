import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import facebook from "../../assets/img/FacebookLogo.png";
import twitter from "../../assets/img/TwitterLogo.png";

/** Bloc « Share: » — Facebook, Twitter et copie du lien de la page. */
export default function ShareLinks({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    { name: "Facebook", icon: facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    {
      name: "Twitter",
      icon: twitter,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    },
  ];

  return (
    <div className="flex items-center gap-5">
      <span className="text-body font-bold text-primary">Share:</span>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${link.name}`}
          className="transition-transform hover:scale-110"
        >
          <img src={link.icon} alt="" className="size-5" />
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        aria-label="Copy link"
        className="flex items-center gap-1.5 text-body font-bold text-neutral-80 transition-colors hover:text-primary"
      >
        {copied ? <Check className="size-5 text-success" aria-hidden /> : <Link2 className="size-5" aria-hidden />}
        <span role="status">{copied ? "Copied!" : ""}</span>
      </button>
    </div>
  );
}
