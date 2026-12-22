import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import PageSkeleton from "../components/layout/PageSkeleton";

export default function RootLayout() {
  const { pathname, hash, key } = useLocation();

  // Retour en haut à chaque changement de page (pas lors d'un simple changement de filtres),
  // sauf si l'adresse vise une section (#about, #contact…).
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  // Défilement vers l'ancre, y compris quand on reclique sur le même lien (nouvelle `key`).
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, key]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-neutral-00"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
