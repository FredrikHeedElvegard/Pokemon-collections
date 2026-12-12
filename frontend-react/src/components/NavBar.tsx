import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";
import { Link } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const NavBar = () => {
  return (
    <>
      <nav className="navbar">
        <Link to="/">HOME</Link>
        <Show when="signed-out">
          <SignInButton />
          <SignUpButton />
        </Show>
        <Show when="signed-out">
          <UserButton />
        </Show>
        <Link to="/collection">My collection</Link>
      </nav>
      <TanStackRouterDevtools />
    </>
  );
};
