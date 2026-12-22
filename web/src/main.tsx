import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./amplify-config";
import { App } from "./App";
import { PrivacyPage } from "./PrivacyPage";
import "./styles.css";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Root element #root not found");
}

// The only public page. Amplify serves index.html for every path.
const isPrivacyPage =
  window.location.pathname.replace(/\/$/, "") === "/privacy";

createRoot(container).render(
  <StrictMode>{isPrivacyPage ? <PrivacyPage /> : <App />}</StrictMode>,
);
