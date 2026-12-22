import { CURRENCY_CODES, useCurrency } from "../../lib/currency";
import Dropdown from "../ui/Dropdown";

const options = CURRENCY_CODES.map((code) => ({ value: code, label: code }));

/** Sélecteur de devise du header : change l'affichage de tous les prix. */
export default function CurrencySelector({ align = "right" }: { align?: "left" | "right" }) {
  const { currency, setCurrency } = useCurrency();
  return <Dropdown label="Currency" value={currency} options={options} onChange={setCurrency} align={align} />;
}
