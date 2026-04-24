import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import App from "./App";
import ErrorBoundary from "./ErrorBoundary";
import "./index.css";

gsap.registerPlugin(useGSAP);

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error('Sayfada "root" yok. index.html\'de <div id="root"></div> olmalı.');
}

createRoot(rootEl).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
