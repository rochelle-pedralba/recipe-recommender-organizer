import PublicHeader from "./PublicHeader";
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <>
      <PublicHeader />
      <Outlet />
    </>
  );
}