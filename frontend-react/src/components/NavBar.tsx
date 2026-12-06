import { Link } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const NavBar = () => {
  return (
    <>
      <div>
        <Link to="/">HOME</Link>
        <Link to="/login">GitHub</Link>
        <Link to="/createAccount">Search</Link>
      </div>
      <TanStackRouterDevtools />
    </>
  );
};
