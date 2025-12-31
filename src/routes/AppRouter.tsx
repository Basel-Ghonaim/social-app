import { Route, Routes } from "react-router-dom";
import { layoutPages } from "./layoutRouter";
import MainLayout from "../layout/MainLayout";
import AuthPage from "../features/auth/pages/AuthPage";

export default function AppRouter() {
  return (
    <>
      <Routes>
        {/* Authentication Route */}
        <Route path="/auth" element={<AuthPage />} />
        {/* Layout Route */}
        <Route path="/socialapp" element={<MainLayout />}>
          {layoutPages.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Route>
      </Routes>
    </>
  );
}
