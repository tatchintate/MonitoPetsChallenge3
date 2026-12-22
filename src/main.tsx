import "@fontsource-variable/manrope";
import "./index.css";
import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import CurrencyProvider from "./providers/CurrencyProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <CurrencyProvider>
          <App />
        </CurrencyProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
