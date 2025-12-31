import { Outlet } from "react-router-dom";
import Header from "../components/header/Headers";

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
