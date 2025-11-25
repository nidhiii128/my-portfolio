import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Ensure page becomes visible ONLY after JS loads

window.addEventListener("load", () => {
  document.documentElement.classList.add("ready");
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
