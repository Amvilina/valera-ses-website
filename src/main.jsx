import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const apex = "гос-сэс.рф";
const puny = "xn----etb7amba7f.xn--p1ai";
const host = location.hostname;
const prodHost = host === apex || host === `www.${apex}` || host === puny || host === `www.${puny}`;
const rawHost = ((location.href.match(/^https?:\/\/([^/?#]+)/i) || [])[1] || "").replace(/:\d+$/, "").toLowerCase();

if (prodHost && !(location.protocol === "https:" && rawHost === apex)) {
  const punyOnly = location.protocol === "https:" && rawHost === puny;
  let hopped = false;
  if (punyOnly) {
    try {
      hopped = sessionStorage.getItem("ses-host") === "1";
    } catch {
      hopped = false;
    }
  }
  if (!punyOnly || !hopped) {
    try {
      sessionStorage.setItem("ses-host", "1");
    } catch {
      /* ignore */
    }
    location.replace(`https://${apex}${location.pathname}${location.search}${location.hash}`);
  }
} else if (location.pathname === "/index.html") {
  history.replaceState(null, "", `/${location.search}${location.hash}`);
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
