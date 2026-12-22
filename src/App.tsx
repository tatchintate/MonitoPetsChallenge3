import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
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
        <Route path="*" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
}
