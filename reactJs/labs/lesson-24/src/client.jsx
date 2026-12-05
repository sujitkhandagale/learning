import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.mjs";
hydrateRoot(document.getElementById("root"), <App />);
