/**
 * La maquette ne dessine que Home, Category et la fiche détail :
 * « About » mène à l'intro de la Home, « Contact » à la newsletter du footer
 * (présente sur toutes les pages, d'où un simple ancrage sur la page courante).
 */
export const ABOUT_LINK = "/#about";
export const CONTACT_LINK = "#contact";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/category", label: "Category" },
  { to: ABOUT_LINK, label: "About" },
  { to: CONTACT_LINK, label: "Contact" },
] as const;
