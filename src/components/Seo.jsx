import { useEffect, useMemo } from "react";
import { absUrl, jsonLd, resolvePage, SITE } from "../data/seo";
import { personalizeLanding, readCityFromSearch } from "../lib/city-personalize";

function upsert(selector, create) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = create();
    document.head.append(node);
  }
  return node;
}

function setMeta(attr, key, value) {
  const node = upsert(`meta[${attr}="${key}"]`, () => {
    const meta = document.createElement("meta");
    meta.setAttribute(attr, key);
    return meta;
  });
  node.setAttribute("content", value);
}

function setLink(rel, href, extra = {}) {
  const node = upsert(`link[rel="${rel}"]${extra.hreflang ? `[hreflang="${extra.hreflang}"]` : ""}`, () => {
    const link = document.createElement("link");
    link.setAttribute("rel", rel);
    if (extra.hreflang) link.setAttribute("hreflang", extra.hreflang);
    return link;
  });
  node.setAttribute("href", href);
}

export function applySeo(page) {
  const url = absUrl(page.path);
  const image = absUrl(page.ogImage || SITE.ogImage);
  document.title = page.title;
  document.documentElement.lang = "ru";
  setMeta("name", "description", page.description);
  setMeta("name", "robots", page.robots);
  setMeta("name", "googlebot", page.robots);
  setMeta("name", "yandex", page.robots.startsWith("noindex") ? "noindex, nofollow" : "index, follow");
  setMeta("property", "og:type", page.type);
  setMeta("property", "og:site_name", SITE.name);
  setMeta("property", "og:locale", SITE.locale);
  setMeta("property", "og:title", page.title);
  setMeta("property", "og:description", page.description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", image);
  setMeta("property", "og:image:alt", page.ogImageAlt || "Специалист ГОС СЭС");
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", page.title);
  setMeta("name", "twitter:description", page.description);
  setMeta("name", "twitter:image", image);
  setLink("canonical", url);
  setLink("alternate", url, { hreflang: "ru" });
  setLink("alternate", url, { hreflang: "x-default" });

  const ld = upsert("#seo-jsonld", () => {
    const script = document.createElement("script");
    script.id = "seo-jsonld";
    script.type = "application/ld+json";
    return script;
  });
  ld.textContent = JSON.stringify(jsonLd(page));
}

function pageForSeo(pathname, search) {
  const base = resolvePage(pathname);
  const city = readCityFromSearch(search || "");
  if (!city || !base.landing) return base;
  const landing = personalizeLanding(base.landing, city);
  return {
    ...base,
    title: landing.title,
    description: landing.description,
    landing,
  };
}

export default function Seo({ pathname, search = "" }) {
  const page = useMemo(() => pageForSeo(pathname, search), [pathname, search]);
  useEffect(() => {
    applySeo(page);
  }, [page]);
  return null;
}
