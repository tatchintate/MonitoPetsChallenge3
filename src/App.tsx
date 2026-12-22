import { Route, Routes } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Category from "./pages/Category";
import ComingSoon from "./pages/ComingSoon";
import Home from "./pages/Home";

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="category" element={<Category />} />
        <Route path="*" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
}
