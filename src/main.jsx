import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const apex = "xn----etb7amba7f.xn--p1ai";
const host = location.hostname;
const prodHost = host === apex || host === `www.${apex}` || host === "гос-сэс.рф" || host === "www.гос-сэс.рф";

if (prodHost && (location.protocol !== "https:" || host !== apex)) {
  location.replace(`https://${apex}${location.pathname}${location.search}${location.hash}`);
} else if (location.pathname === "/index.html") {
  history.replaceState(null, "", `/${location.search}${location.hash}`);
}

const redirect = sessionStorage.getItem("spa-redirect");
if (redirect) {
  sessionStorage.removeItem("spa-redirect");
  history.replaceState(null, "", redirect);
}

document.addEventListener(
  "error",
  (event) => {
    const img = event.target;
    if (img instanceof HTMLImageElement) img.classList.add("is-empty");
  },
  true,
);

const root = document.getElementById("root");
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
