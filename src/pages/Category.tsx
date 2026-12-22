import Breadcrumb from "../components/category/Breadcrumb";
import Filter from "../components/category/Filter";
import HeroDogsBanner from "../components/category/HeroDogsBanner";

// Page refaite à l'étape 4 (filtres fonctionnels, tri, pagination) — inchangée ici.
export default function Category() {
  return (
    <>
      <Breadcrumb />
      <HeroDogsBanner />
      <Filter />
    </>
  );
}
