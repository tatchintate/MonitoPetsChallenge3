import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ABOUT_LINK } from "./components/layout/navigation";
import RootLayout from "./layouts/RootLayout";
import ComingSoon from "./pages/ComingSoon";
import Home from "./pages/Home";

// Chargées à la demande : la Home reste dans le bundle principal.
const Category = lazy(() => import("./pages/Category"));
const PetDetail = lazy(() => import("./pages/PetDetail"));

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="category" element={<Category />} />
        <Route path="pets/:id" element={<PetDetail />} />
        {/* Anciennes adresses : pas de page dédiée dans la maquette. */}
        <Route path="about" element={<Navigate to={ABOUT_LINK} replace />} />
        <Route path="contact" element={<Navigate to="/#contact" replace />} />
        <Route path="*" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
}
