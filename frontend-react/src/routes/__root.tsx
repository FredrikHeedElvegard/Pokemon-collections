import { createRootRoute, Outlet } from "@tanstack/react-router";
import { NavBar } from "../components/NavBar.tsx";

export const Route = createRootRoute({
  component: () => (
    <>
      <NavBar />
      <Outlet />
    </>
  ),
});
