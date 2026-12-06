import { Providers } from "./Providers";
import { CollectionApp } from "./components/CollectionApp.tsx";
import "./styles/app.css";
import "./styles/reset.css";
import { ToastContainer } from "react-toastify";

export const App = () => {
  return (
    <>
      <ToastContainer />
      <Providers>
        <CollectionApp />
      </Providers>
    </>
  );
};
