import { Link } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const NavBar = () => {
  return (
    <>
      <nav className="navbar">
        <Link to="/">HOME</Link>
        <Link to="/login">Login</Link>
        <Link to="/createAccount">Create account</Link>
        <Link to="/collection">My collection</Link>
      </nav>
      <TanStackRouterDevtools />
    </>
  );
};
