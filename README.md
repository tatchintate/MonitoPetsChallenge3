# Monito — Pets for Best

Site e-commerce d'adoption d'animaux, intégré à partir de la maquette Figma
« [FREE TEMPLATE] eCommerce Website – Monito Pets for Best ».

**Pages :** Home · Category (filtres, tri, pagination) · fiche animal (`/pets/:id`).

![Page d'accueil Monito en desktop et en mobile](docs/screenshots/home.webp)

| Category | Fiche animal |
| --- | --- |
| ![Page Category : filtres, tri et grille des chiots](docs/screenshots/category.webp) | ![Fiche animal : galerie, caractéristiques et garanties](docs/screenshots/detail.webp) |

![Home, Category et fiche animal en mobile](docs/screenshots/mobile.webp)

## Démarrer

```bash
npm install
npm run dev       # serveur de développement — http://localhost:5173
npm test          # tests unitaires (Vitest)
npm run lint      # ESLint
npm run build     # build de production dans dist/
npm run preview   # sert le build localement
```

Node 20.19+ ou 22.12+ (exigence de Vite 7).

## Stack

React 19 · TypeScript (strict) · Vite 7 · Tailwind CSS v4 · React Router 7 · Motion · lucide-react · Vitest.
Police : Manrope (remplace Gilroy, sous licence payante), auto-hébergée via `@fontsource-variable/manrope`.

## Organisation

```
src/
├── index.css            # design tokens (@theme) : couleurs, typo, ombre, conteneur
├── main.tsx / App.tsx   # providers et routes (Category et fiche chargées à la demande)
├── layouts/             # RootLayout : header, <main>, footer
├── pages/               # Home, Category, PetDetail, ComingSoon
├── components/
│   ├── ui/              # design system : Button, Input, Checkbox, Dropdown, Badge,
│   │                    #   ProductCard, Banner, Section, Breadcrumb, Pagination, Drawer…
│   ├── layout/          # Header, Footer, Newsletter, CurrencySelector
│   ├── home/            # sections de la Home
│   ├── category/        # FilterPanel
│   └── pet/             # Gallery, ShareLinks, CustomerCarousel
├── data/                # données typées (pets, products, articles)
├── lib/                 # logique pure et testée : catalog (filtres/tri/pagination),
│                        #   currency (devise, formatPrice), format, cn
└── providers/           # CurrencyProvider
```

## Conventions

- **Tokens avant pixels.** Utiliser les classes issues de `index.css` (`text-primary`, `text-h4`,
  `shadow-card`, `container-page`…), pas de couleurs ou tailles en dur.
- **Composer les classes avec `cn()`.** Il s'appuie sur tailwind-merge : une classe passée via
  `className` remplace proprement celle du composant.
- **Filtres dans l'URL.** La page Category lit et écrit ses filtres dans les query params
  (`?size=Small&color=Tan&sort=price-asc&page=2`), donc partageables et compatibles avec « Retour ».
- **Prix en VND.** Les données stockent des VND ; l'affichage passe par `useCurrency().format()`.
  Les taux USD/EUR de `lib/currency.ts` sont indicatifs.
- **Accessibilité.** Contraste AA vérifié sur les couples de tokens, focus visible, labels sur
  tous les champs, animations coupées si l'utilisateur préfère réduire les mouvements.

## Déploiement

Netlify, configuré par `netlify.toml` : tests puis build à chaque push sur `main`, redirection
SPA vers `index.html`, cache long sur `/assets/*`.

## Reste à faire

- Pages About, Contact, blog, vendeurs : elles affichent pour l'instant « Coming soon ».
- Vraies photos : galerie de la fiche (une seule photo par animal aujourd'hui) et carrousel clients.
- Revue au pixel près face au fichier Figma.
