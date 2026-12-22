/** « 2022-10-12 » → « 12-Oct-2022 » (format de la maquette). */
export function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  const parts = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
    .formatToParts(date)
    .reduce<Record<string, string>>((acc, part) => ({ ...acc, [part.type]: part.value }), {});
  return `${parts.day}-${parts.month}-${parts.year}`;
}

export function formatAge(months: number): string {
  return `${months} Month${months > 1 ? "s" : ""}`;
}

export function yesNo(value: boolean): string {
  return value ? "Yes" : "No";
}
