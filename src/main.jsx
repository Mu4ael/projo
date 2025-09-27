import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/Global.scss";
import { RouterProvider } from "react-router";
import { router } from "./router/RouterConfig.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
