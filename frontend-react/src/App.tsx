import { createRouter, Router, RouterProvider } from "@tanstack/react-router";
import { Providers } from "./Providers";
import "./styles/app.css";
import "./styles/reset.css";
import { routeTree } from "./routeTree.gen";
import { ToastContainer } from "react-toastify";

const router = createRouter({ routeTree });

export const App = () => {
  return (
    <>
      <ToastContainer />
      <Providers>
        <RouterProvider router={Router} />
      </Providers>
    </>
  );
};
