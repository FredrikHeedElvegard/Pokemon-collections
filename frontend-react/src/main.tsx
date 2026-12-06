import { Providers } from "@/Providers";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

/* import { Providers } from "@/Providers";
import { BootcampApp } from "@/components";
import "@/styles/app.css";
import "@/styles/reset.css";
import { ToastContainer } from "react-toastify";

export const App = () => {
  return (
    <>
      <ToastContainer />
      <Providers>
        <BootcampApp />
      </Providers>
    </>
  );
}; */
