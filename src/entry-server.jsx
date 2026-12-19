import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { resolvePage } from "./data/seo";

export function render(url) {
  const html = renderToString(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
  return { html, page: resolvePage(url) };
}

export { PRERENDER_PATHS, jsonLd, absUrl, SITE } from "./data/seo";
