import { readFileSync } from "node:fs";

const key = "b32c9e5ec6c5831fff58b45969dd297b";
const host = "xn----etb7amba7f.xn--p1ai";
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const body = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList,
};

const endpoints = ["https://api.indexnow.org/indexnow", "https://yandex.com/indexnow"];

for (const endpoint of endpoints) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  console.log(endpoint, response.status, await response.text());
}
