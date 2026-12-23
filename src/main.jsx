import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { LanguageProvider } from "./i18n";
import "@fontsource-variable/outfit";
import "@fontsource/instrument-serif";
import "./styles/base.css";
import "./styles/phone.css";
import "./styles/home.css";
import "./styles/experience.css";
import "./styles/projects.css";
import "./styles/about.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </StrictMode>,
);
