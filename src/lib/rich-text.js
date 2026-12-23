const LINK = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

export function plainText(text) {
  return text.replace(LINK, "$1");
}

export function richParts(text) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index > last) parts.push({ type: "text", value: text.slice(last, match.index) });
    parts.push({ type: "link", href: match[2], value: match[1] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ type: "text", value: text.slice(last) });
  return parts;
}
