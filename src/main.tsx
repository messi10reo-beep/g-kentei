import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

const container = document.getElementById("root");
if (container === null) {
  throw new Error("Root element not found");
}

// Offline support for the deployed site. Skipped on localhost (dev) so the
// service worker never serves stale assets during development, and skipped for
// the file:// app build where there is no origin to scope a worker to.
const host = window.location.hostname;
const isLocalDev = host === "localhost" || host === "127.0.0.1";
if (
  "serviceWorker" in navigator &&
  window.location.protocol.startsWith("http") &&
  !isLocalDev
) {
  // When a new worker takes control (after a deploy), reload once so users
  // immediately get the latest version instead of a cached older build.
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloaded) return;
    reloaded = true;
    window.location.reload();
  });
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("/sw.js").catch(() => {
      // Registration failure (e.g. unsupported browser) only disables offline.
    });
  });
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
