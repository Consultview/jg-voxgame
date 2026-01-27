import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Vouchers from "../pages/Vouchers";
import Sobre from "../pages/Sobre";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/vouchers" element={<Vouchers />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
