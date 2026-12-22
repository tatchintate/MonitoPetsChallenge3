import { Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Link, NavLink, useMatch, useNavigate } from "react-router-dom";
import logo from "../../assets/img/LogoMonito.png";
import { cn } from "../../lib/cn";
import Button from "../ui/Button";
import Input from "../ui/Input";
import CurrencySelector from "./CurrencySelector";
import { CONTACT_LINK, NAV_LINKS } from "./navigation";

/** Les liens vers une ancre (#about, #contact) ne sont jamais « la page courante ». */
const isAnchor = (to: string) => to.includes("#");

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn("group relative py-1 font-bold transition-colors", isActive ? "text-primary" : "text-primary-80 hover:text-primary");

/** Libellé + soulignement : glisse d'un lien à l'autre (lien actif), se dessine au survol (autres liens). */
function NavLabel({ label, isActive }: { label: string; isActive: boolean }) {
  return (
    <>
      {label}
      {isActive ? (
        <motion.span
          layoutId="nav-indicator"
          aria-hidden
          className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-primary/40 transition-transform duration-300 group-hover:scale-x-100"
        />
      )}
    </>
  );
}

/**
 * Header sticky : transparent en haut de page, fond + « Shadow 1 » au scroll,
 * masqué quand on descend et réaffiché dès qu'on remonte.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const navigate = useNavigate();
  // Maquette mobile de la fiche : pas de header, la photo occupe le haut de l'écran.
  const onPetPage = useMatch("/pets/:id") !== null;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      // Petit seuil pour ignorer les micro-défilements (rebond du trackpad).
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > 160 && y > lastY.current);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setSearchOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const onSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q")?.toString().trim();
    setSearchOpen(false);
    navigate(query ? `/category?q=${encodeURIComponent(query)}` : "/category");
  };

  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || menuOpen;
  // Lien actif : jamais pour une ancre ; « Category » reste actif sur une fiche, qui fait partie du catalogue.
  const activeFor = (to: string, isActive: boolean) => !isAnchor(to) && (isActive || (to === "/category" && onPetPage));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-20 transition-[background-color,box-shadow,translate] duration-300 ease-out",
        solid ? "bg-neutral-00/95 shadow-card backdrop-blur" : "bg-transparent",
        hidden && !menuOpen && !searchOpen && "-translate-y-full",
        onPetPage && "max-md:hidden",
      )}
    >
      <div className="container-page flex h-full items-center justify-between gap-6">
        {/* Mobile / tablette : menu, logo centré, recherche */}
        <button
          type="button"
          className="-ml-2 rounded-full p-2 text-primary-80 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        <Link to="/" onClick={closeMenu} className="shrink-0" aria-label="Monito — Pets for Best, home">
          <img src={logo} alt="" className="h-10 w-auto" width={115} height={40} />
        </Link>

        <button
          type="button"
          className="-mr-2 rounded-full p-2 text-primary-80 lg:hidden"
          aria-label="Search"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="size-6" />
        </button>

        {/* Desktop */}
        <nav aria-label="Main" className="mr-auto hidden items-center gap-8 pl-4 lg:flex xl:gap-12 xl:pl-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              aria-current={isAnchor(link.to) ? false : "page"}
              className={({ isActive }) => navLinkClass({ isActive: activeFor(link.to, isActive) })}
            >
              {({ isActive }) => <NavLabel label={link.label} isActive={activeFor(link.to, isActive)} />}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <form role="search" onSubmit={onSearch}>
            <Input
              name="q"
              type="search"
              label="Search"
              hideLabel
              shape="pill"
              placeholder="Search something here!"
              iconLeft={<Search className="size-5" />}
              containerClassName="w-56 xl:w-70"
              className="h-11 border-neutral-10 bg-neutral-00"
            />
          </form>
          <Button to={CONTACT_LINK} size="sm" className="h-11 px-7 text-body-lg">
            Join the community
          </Button>
          <CurrencySelector />
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full bg-neutral-00 shadow-card lg:hidden">
          <nav aria-label="Main" className="container-page flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                onClick={closeMenu}
                aria-current={isAnchor(link.to) ? false : "page"}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3 py-3 font-bold",
                    activeFor(link.to, isActive) ? "bg-secondary-40 text-primary" : "text-primary-80",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-neutral-10 pt-4">
              <Button to={CONTACT_LINK} size="sm" onClick={closeMenu}>
                Join the community
              </Button>
              <CurrencySelector />
            </div>
          </nav>
        </div>
      )}

      {/* Recherche mobile plein écran */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-peach/40 backdrop-blur-sm lg:hidden"
          onClick={(event) => event.target === event.currentTarget && setSearchOpen(false)}
        >
          <form role="search" onSubmit={onSearch} className="container-page flex items-center gap-2 pt-4">
            <Input
              name="q"
              type="search"
              label="Search"
              hideLabel
              shape="pill"
              autoFocus
              placeholder="Search something here!"
              iconLeft={<Search className="size-5" />}
              containerClassName="flex-1"
              className="h-12 shadow-card"
            />
            <Button variant="ghost" size="icon" aria-label="Close search" onClick={() => setSearchOpen(false)} className="bg-neutral-00">
              <X className="size-5" />
            </Button>
          </form>
        </div>
      )}
    </header>
  );
}
