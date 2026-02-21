import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CompareProvider } from "./context/CompareContext";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <CompareProvider>
    <App />
  </CompareProvider>
);