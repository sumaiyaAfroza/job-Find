import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router";
import { router } from "./router/Routes.jsx";
import AuthProvider from "./provider/AuthProvider.jsx";
import { Bounce, ToastContainer } from "react-toastify";
import { HelmetProvider } from "react-helmet-async";


createRoot(document.getElementById("root")).render(
 

<HelmetProvider>
<AuthProvider>
    <RouterProvider router={router}></RouterProvider>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
      transition={Bounce}
    />
  </AuthProvider>
</HelmetProvider>

);
