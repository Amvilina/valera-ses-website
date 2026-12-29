import { LANDINGS } from "./landings";
import { BLOG_INDEX, getPost } from "./blog";
import { plainText } from "../lib/rich-text";

export const SITE = {
  origin: "https://xn----etb7amba7f.xn--p1ai",
  name: "ГОС СЭС",
  legalName: "ИП Гуреев Валерий Вячеславович",
  phone: "+74959759702",
  email: "info.sesmoskva@yandex.ru",
  locale: "ru_RU",
  ogImage: "/assets/img/hero.webp",
  logo: "/assets/img/logo.webp",
};

export const LEGAL_SEO = {
  "/privacy.html": {
    title: "Политика конфиденциальности — ГОС СЭС",
    description: "Политика конфиденциальности ИП Гуреева Валерия Вячеславовича, сайт гос-сэс.рф.",
  },
  "/oferta.html": {
    title: "Публичная оферта — ГОС СЭС",
    description: "Публичная оферта ИП Гуреева Валерия Вячеславовича на подбор специалистов по дезинсекции, дезинфекции и уничтожению плесени.",
  },
  "/soglasie.html": {
    title: "Согласие на обработку персональных данных — ГОС СЭС",
    description: "Согласие пользователя сайта гос-сэс.рф на обработку персональных данных.",
  },
  "/cookies.html": {
    title: "Политика использования файлов cookie — ГОС СЭС",
    description: "Как сайт гос-сэс.рф использует файлы cookie.",
  },
};

export const PRERENDER_PATHS = [
  "/",
  "/tarakany.html",
  "/klopy.html",
  "/gryzuny.html",
  "/myshi.html",
  "/krysy.html",
  "/blohi.html",
  "/kozheedy.html",
  "/dezinfekciya.html",
  "/blog.html",
  "/podgotovka-kvartiry.html",
  "/priznaki-klopov.html",
  "/priznaki-tarakanov.html",
  "/privacy.html",
  "/oferta.html",
  "/soglasie.html",
  "/cookies.html",
  "/spasibo.html",
  "/404.html",
];

export function absUrl(path) {
  if (!path || path === "/") return `${SITE.origin}/`;
  return `${SITE.origin}${path}`;
}

export function resolvePage(pathname) {
  const path = pathname === "/index.html" ? "/" : pathname;
  const landing = Object.values(LANDINGS).find((page) => page.path === path);
  if (landing) {
    return {
      path: landing.path,
      title: landing.title,
      description: landing.description,
      robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      type: "website",
      landing,
    };
  }
  if (path === BLOG_INDEX.path) {
    return {
      path: BLOG_INDEX.path,
      title: BLOG_INDEX.title,
      description: BLOG_INDEX.description,
      robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      type: "website",
      blog: BLOG_INDEX,
    };
  }
  const post = getPost(path);
  if (post) {
    return {
      path: post.path,
      title: post.title,
      description: post.description,
      robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      type: "article",
      ogImage: post.image,
      ogImageAlt: post.imageAlt,
      post,
    };
  }
  if (LEGAL_SEO[path]) {
    return {
      path,
      title: LEGAL_SEO[path].title,
      description: LEGAL_SEO[path].description,
      robots: "index, follow",
      type: "article",
    };
  }
  if (path === "/spasibo.html") {
    return {
      path,
      title: "Спасибо за заявку — ГОС СЭС",
      description: "Заявка принята. Специалист ГОС СЭС свяжется с вами.",
      robots: "noindex, nofollow",
      type: "website",
    };
  }
  return {
    path: path === "/404.html" ? "/404.html" : path,
    title: "Страница не найдена — ГОС СЭС",
    description: "Такой страницы на сайте ГОС СЭС нет.",
    robots: "noindex, nofollow",
    type: "website",
    notFound: true,
  };
}

export function jsonLd(page) {
  const url = absUrl(page.path);
  const business = {
    "@type": "LocalBusiness",
    "@id": `${SITE.origin}/#business`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${SITE.origin}/`,
    image: absUrl(SITE.ogImage),
    logo: absUrl(SITE.logo),
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "₽₽",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Берёзовая аллея, 7Б",
      addressLocality: "Москва",
      addressRegion: "Москва",
      postalCode: "127273",
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 55.853455,
      longitude: 37.61168,
    },
    hasMap: "https://yandex.ru/maps/?text=127273%2C%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%91%D0%B5%D1%80%D1%91%D0%B7%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%B0%D0%BB%D0%BB%D0%B5%D1%8F%2C%207%D0%91",
    areaServed: [
      { "@type": "City", name: "Москва" },
      { "@type": "AdministrativeArea", name: "Московская область" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: ["https://t.me/dezcentrses"],
  };

  const graph = [
    business,
    {
      "@type": "WebSite",
      "@id": `${SITE.origin}/#website`,
      url: `${SITE.origin}/`,
      name: SITE.name,
      inLanguage: "ru-RU",
      publisher: { "@id": `${SITE.origin}/#business` },
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "ru-RU",
      isPartOf: { "@id": `${SITE.origin}/#website` },
      about: { "@id": `${SITE.origin}/#business` },
    },
  ];

  if (page.blog) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE.origin}/` },
        { "@type": "ListItem", position: 2, name: page.blog.crumb, item: url },
      ],
    });
  }

  if (page.post) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE.origin}/` },
        { "@type": "ListItem", position: 2, name: "Блог", item: absUrl(BLOG_INDEX.path) },
        { "@type": "ListItem", position: 3, name: page.post.crumb, item: url },
      ],
    });
    graph.push({
      "@type": "BlogPosting",
      headline: page.post.h1,
      description: page.description,
      datePublished: page.post.date,
      dateModified: page.post.date,
      inLanguage: "ru-RU",
      image: absUrl(page.post.image),
      author: { "@id": `${SITE.origin}/#business` },
      publisher: { "@id": `${SITE.origin}/#business` },
      mainEntityOfPage: url,
    });
  }

  if (page.landing && page.path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE.origin}/` },
        { "@type": "ListItem", position: 2, name: page.landing.crumb, item: url },
      ],
    });
    graph.push({
      "@type": "Service",
      name: page.landing.h1,
      description: page.description,
      provider: { "@id": `${SITE.origin}/#business` },
      areaServed: "Москва и Московская область",
      url,
    });
  }

  if (page.landing?.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.landing.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: plainText(answer) },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
