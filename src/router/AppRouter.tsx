import { Route, Routes } from "react-router-dom";
import { AuthRoutes } from "../auth/routes/AuthRoutes";
import { CobranzaRoutes } from "../cobranza/routes/CobranzaRoutes";

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/*" element={<CobranzaRoutes />} />
        <Route path="/auth/*" element={<AuthRoutes />} />
      </Routes>

      {/* <Routes>
        {status === "authenticated" ? (
          <Route path="/*" element={<JournalRoutes />} />
        ) : (
          <Route path="/auth/*" element={<AuthRoutes />} />
        )}

        <Route path="/*" element={<Navigate to={"/auth/login"} />}></Route>
      </Routes> */}
    </>
  );
};
