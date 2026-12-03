import { createRoot, hydrateRoot } from "react-dom/client";
import type { DehydratedState } from "@tanstack/react-query";
import App from "./App.tsx";
import "./index.css";

declare global {
  interface Window {
    __REACT_QUERY_STATE__?: DehydratedState;
    __PRERENDERED_PATH__?: string;
  }
}

const rootEl = document.getElementById("root")!;
const dehydratedState = window.__REACT_QUERY_STATE__;
const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
const prerenderedPath = window.__PRERENDERED_PATH__?.replace(/\/$/, "") || undefined;

if (rootEl.hasChildNodes() && prerenderedPath === currentPath) {
  hydrateRoot(rootEl, <App dehydratedState={dehydratedState} />);
} else {
  createRoot(rootEl).render(<App dehydratedState={dehydratedState} />);
}
