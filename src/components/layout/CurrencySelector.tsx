import type { ReactNode } from "react";
import { CURRENCY_CODES, useCurrency, type CurrencyCode } from "../../lib/currency";
import Dropdown from "../ui/Dropdown";

/** Drapeaux ronds simplifiés (20 px), comme dans la maquette. */
const FLAGS: Record<CurrencyCode, ReactNode> = {
  VND: (
    <>
      <circle cx="10" cy="10" r="10" fill="#DA251D" />
      <path fill="#FFCD00" d="m10 4.6 1.3 3.9h4.1l-3.3 2.4 1.3 3.9L10 12.4l-3.4 2.4 1.3-3.9-3.3-2.4h4.1z" />
    </>
  ),
  USD: (
    <>
      <circle cx="10" cy="10" r="10" fill="#fff" />
      <path fill="#B22234" d="M2 3.5h16v2H2zm-2 4h20v2H0zm0 4h20v2H0zm2 4h16v2H2z" />
      <path fill="#3C3B6E" d="M10 0A10 10 0 0 0 0 10h10z" />
    </>
  ),
  EUR: (
    <>
      <circle cx="10" cy="10" r="10" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * Math.PI) / 6;
        return <circle key={i} cx={10 + 5.5 * Math.cos(angle)} cy={10 + 5.5 * Math.sin(angle)} r="0.9" fill="#FC0" />;
      })}
    </>
  ),
};

const options = CURRENCY_CODES.map((code) => ({
  value: code,
  label: (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 20 20" className="size-5 shrink-0 overflow-hidden rounded-full" aria-hidden>
        {FLAGS[code]}
      </svg>
      {code}
    </span>
  ),
}));

/** Sélecteur de devise du header : change l'affichage de tous les prix. */
export default function CurrencySelector({ align = "right" }: { align?: "left" | "right" }) {
  const { currency, setCurrency } = useCurrency();
  return <Dropdown label="Currency" value={currency} options={options} onChange={setCurrency} align={align} />;
}
