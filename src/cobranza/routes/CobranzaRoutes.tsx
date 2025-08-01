import { Navigate, Route, Routes } from "react-router-dom";
import { CobranzaPage } from "../pages/CobranzaPage";

export const CobranzaRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<CobranzaPage />} />
      <Route path="/*" element={<Navigate to={"/"} />} />
    </Routes>
  );
};
