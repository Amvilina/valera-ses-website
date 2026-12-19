import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { absUrl, jsonLd, PRERENDER_PATHS, render, SITE } from "../dist/server/entry-server.js";

const dist = resolve("dist");
const template = readFileSync(resolve(dist, "index.html"), "utf8");

function upsertMeta(html, attr, key, value) {
  const re = new RegExp(`<meta[^>]*${attr}=["']${key}["'][^>]*>`, "i");
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(value)}">`;
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `    ${tag}\n</head>`);
}

function upsertLink(html, rel, href, extra = "") {
  const re = extra
    ? new RegExp(`<link[^>]*rel=["']${rel}["'][^>]*${extra}[^>]*>`, "i")
    : new RegExp(`<link[^>]*rel=["']${rel}["'][^>]*>`, "i");
  const tag = `<link rel="${rel}" href="${href}"${extra ? ` ${extra}` : ""}>`;
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `    ${tag}\n</head>`);
}

function escapeAttr(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}

function applyHead(html, page) {
  const url = absUrl(page.path);
  const image = absUrl(page.ogImage || SITE.ogImage);
  let next = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
  next = upsertMeta(next, "name", "description", page.description);
  next = upsertMeta(next, "name", "robots", page.robots);
  next = upsertMeta(next, "name", "googlebot", page.robots);
  next = upsertMeta(next, "property", "og:type", page.type);
  next = upsertMeta(next, "property", "og:site_name", SITE.name);
  next = upsertMeta(next, "property", "og:locale", SITE.locale);
  next = upsertMeta(next, "property", "og:title", page.title);
  next = upsertMeta(next, "property", "og:description", page.description);
  next = upsertMeta(next, "property", "og:url", url);
  next = upsertMeta(next, "property", "og:image", image);
  next = upsertMeta(next, "name", "twitter:card", "summary_large_image");
  next = upsertMeta(next, "name", "twitter:title", page.title);
  next = upsertMeta(next, "name", "twitter:description", page.description);
  next = upsertMeta(next, "name", "twitter:image", image);
  next = upsertLink(next, "canonical", url);
  next = upsertLink(next, "alternate", url, 'hreflang="ru"');
  const ld = `<script type="application/ld+json" id="seo-jsonld">${JSON.stringify(jsonLd(page))}</script>`;
  next = next.includes('id="seo-jsonld"')
    ? next.replace(/<script type="application\/ld\+json" id="seo-jsonld">[\s\S]*?<\/script>/, ld)
    : next.replace("</head>", `    ${ld}\n</head>`);
  return next;
}

for (const path of PRERENDER_PATHS) {
  const { html, page } = render(path);
  let out = applyHead(template, page);
  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = path === "/" ? resolve(dist, "index.html") : resolve(dist, `.${path}`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, out);
}

console.log(`prerendered ${PRERENDER_PATHS.length} pages`);
