import { Link } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const NavBar = () => {
  return (
    <>
      <div>
        <Link to="/">FIJI</Link>
        <Link to="https://github.com/saltsthlm/FIJI-cs-2027-02-lab-react-gallery">
          GitHub
        </Link>
        <Link
          to="/search"
          search={{ q: sessionStorage.getItem("lastSearch") || undefined }}
        >
          Search
        </Link>
        <Link to="/about">About</Link>
      </div>
      <TanStackRouterDevtools />
    </>
  );
};
