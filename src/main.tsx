import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import { App } from "./App.jsx";
import { testWs } from "../js/ws";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Missing #root mount point");
}

testWs();

createRoot(container).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
