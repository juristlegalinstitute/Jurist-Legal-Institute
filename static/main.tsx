import React from "react";
import { createRoot } from "react-dom/client";
import { Home } from "../src/components/site/home";
import "../src/styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Home />
  </React.StrictMode>,
);
