import { createContext, useContext } from "react";

export type CurrencyCode = "VND" | "USD" | "EUR";

interface CurrencyInfo {
  label: string;
  locale: string;
  /** Valeur d'1 VND dans cette devise. */
  perVnd: number;
}

/**
 * Les prix sont stockés en VND.
 * Taux indicatifs (déc. 2026) : à remplacer par une API de change avant toute vente réelle.
 */
export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  VND: { label: "VND", locale: "vi-VN", perVnd: 1 },
  USD: { label: "USD", locale: "en-US", perVnd: 1 / 26_000 },
  EUR: { label: "EUR", locale: "fr-FR", perVnd: 1 / 30_000 },
};

export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];

/** Formate un prix VND dans la devise choisie — ex. « 6.900.000 VND » ou « $265.38 ». */
export function formatPrice(amountVnd: number, currency: CurrencyCode = "VND"): string {
  const { locale, perVnd } = CURRENCIES[currency];
  const value = amountVnd * perVnd;
  if (currency === "VND") {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)} VND`;
  }
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  format: (amountVnd: number) => string;
}

export const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function useCurrency(): CurrencyContextValue {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency doit être utilisé dans <CurrencyProvider>");
  return context;
}
