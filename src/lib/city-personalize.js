import cities from "../data/cities.json";

const BY_SLUG = new Map(cities.map((c) => [c.slug.toLowerCase(), c]));
const STORAGE_KEY = "ad_city";

/** Локатив без предлога: «в Балашихе» → «Балашихе», «во Фрязино» → «Фрязино». */
export function locative(city) {
  return city.prep.replace(/^в(?:о)?\s+/u, "");
}

function replacements(city) {
  const loc = locative(city);
  return [
    ["в Москве и МО", `${city.prep} и по области`],
    ["Москве и МО", `${loc} и по области`],
    ["Москва и МО", `${city.name} и МО`],
    ["по Москве и области", `${city.prep} и по области`],
    ["по Москве", `по ${loc}`],
    ["в Москве", city.prep],
    ["Москве", loc],
    ["Москва", city.name],
  ];
}

export function personalizeText(text, city) {
  if (!text || !city || city.slug === "msk") return text;
  let out = text;
  for (const [from, to] of replacements(city)) {
    out = out.split(from).join(to);
  }
  return out;
}

function personalizeStringArray(pairs, city) {
  return pairs.map(([a, b]) => [personalizeText(a, city), personalizeText(b, city)]);
}

export function personalizeLanding(page, city) {
  if (!city || city.slug === "msk" || city.slug === "mo") {
    if (city?.slug === "mo") {
      return page;
    }
    return page;
  }
  return {
    ...page,
    title: personalizeText(page.title, city),
    description: personalizeText(page.description, city),
    h1: personalizeText(page.h1, city),
    faqTitle: personalizeText(page.faqTitle, city),
    process: personalizeStringArray(page.process, city),
    reasons: page.reasons.map(([icon, title, text]) => [
      icon,
      personalizeText(title, city),
      personalizeText(text, city),
    ]),
    faq: personalizeStringArray(page.faq, city),
    cityLabel: city.name,
    cityPrep: city.prep,
  };
}

export function resolveCity(slug) {
  if (!slug) return null;
  return BY_SLUG.get(String(slug).trim().toLowerCase()) ?? null;
}

export function readCityFromSearch(search) {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get("city") || params.get("город");
    if (raw) return resolveCity(raw);
    return resolveCity(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function persistCity(city) {
  if (!city?.slug) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, city.slug);
  } catch {
    /* ignore */
  }
}

export function withCityQuery(path, citySlug) {
  if (!citySlug || citySlug === "msk") return path;
  const base = path.split("?")[0];
  return `${base}?city=${encodeURIComponent(citySlug)}`;
}

export { cities as CITY_LIST };