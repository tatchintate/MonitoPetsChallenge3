import { useMemo, useState, type ReactNode } from "react";
import { CURRENCIES, CurrencyContext, formatPrice, type CurrencyCode } from "../lib/currency";

const STORAGE_KEY = "monito:currency";

function readStoredCurrency(): CurrencyCode {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored && stored in CURRENCIES ? (stored as CurrencyCode) : "VND";
}

export default function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(readStoredCurrency);

  const value = useMemo(
    () => ({
      currency,
      setCurrency: (next: CurrencyCode) => {
        localStorage.setItem(STORAGE_KEY, next);
        setCurrencyState(next);
      },
      format: (amountVnd: number) => formatPrice(amountVnd, currency),
    }),
    [currency],
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
