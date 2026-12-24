import cities from "../data/cities.json";

const BY_SLUG = new Map(cities.map((c) => [c.slug.toLowerCase(), c]));
const STORAGE_KEY = "ad_city";

/** Локатив без предлога: «в Балашихе» → «Балашихе», «во Фрязино» → «Фрязино». */
export function locative(city) {
  return city.prep.replace(/^в(?:о)?\s+/u, "");
}

/** «Балашиха и пригород», «Москва и пригород». */
export function cityAreaLabel(city) {
  if (!city) return "Москва и пригород";
  return city.area ?? (city.slug === "mo" ? "Москва и МО" : `${city.name} и пригород`);
}

/** «в Балашихе и пригороде», «в Москве и пригороде». */
export function cityAreaPrep(city) {
  if (!city) return "в Москве и пригороде";
  if (city.areaPrep) return city.areaPrep;
  if (city.slug === "mo") return city.prep;
  return `${city.prep} и пригороде`;
}

function replacements(city) {
  const loc = locative(city);
  const area = cityAreaLabel(city);
  const areaPrep = cityAreaPrep(city);
  return [
    ["в Москве и МО", areaPrep],
    ["Москве и МО", `${loc} и пригороде`],
    ["Москва и МО", area],
    ["Москва и пригород", area],
    ["в Москве и пригороде", areaPrep],
    ["по Москве и области", areaPrep],
    ["по Москве и пригороду", `по ${loc} и пригороду`],
    ["по Москве", `по ${loc} и пригороду`],
    ["в Москве", city.prep],
    ["Москве", loc],
    ["Москва", city.name],
  ];
}

export function personalizeText(text, city) {
  if (!text || !city || city.slug === "msk" || city.slug === "mo") return text;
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
    cityLabel: cityAreaLabel(city),
    cityPrep: cityAreaPrep(city),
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