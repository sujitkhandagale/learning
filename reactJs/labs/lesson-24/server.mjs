import React from "react";
import { renderToString } from "react-dom/server";
import App from "./src/App.mjs";
console.log(renderToString(React.createElement(App)));
