import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
// GitHub Pages serves 404.html for nested SPA routes; restore the original URL.
const redirect = new URLSearchParams(window.location.search).get("__route");
if (redirect && redirect.startsWith("/") && !redirect.startsWith("//"))
  window.history.replaceState(
    null,
    "",
    `${import.meta.env.BASE_URL.replace(/\/$/, "")}${redirect}`,
  );
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
