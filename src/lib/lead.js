import { LEAD_URL } from "../data/site";

const COUNTER = 114209573;

function digits(value) {
  const raw = String(value ?? "").trim();
  return /^\d{5,}$/.test(raw) ? raw : "";
}

function cookieUid() {
  const match = document.cookie.match(/(?:^|; )_ym_uid=([^;]+)/);
  return digits(match ? decodeURIComponent(match[1]) : "");
}

function yclid() {
  const fromUrl = digits(new URLSearchParams(location.search).get("yclid"));
  if (fromUrl) {
    try {
      sessionStorage.setItem("yclid", fromUrl);
    } catch {
      /* ignore */
    }
    return fromUrl;
  }
  try {
    return digits(sessionStorage.getItem("yclid"));
  } catch {
    return "";
  }
}

function clientId() {
  const fallback = cookieUid();
  return new Promise((resolve) => {
    if (typeof window.ym !== "function") {
      resolve(fallback);
      return;
    }
    let settled = false;
    const done = (value) => {
      if (settled) return;
      settled = true;
      resolve(digits(value) || fallback);
    };
    try {
      window.ym(COUNTER, "getClientID", done);
    } catch {
      done(fallback);
    }
    setTimeout(() => done(fallback), 700);
  });
}

export async function visitorIds() {
  return { clientId: await clientId(), yclid: yclid() };
}

export async function sendLead({ phone, name = "", plan = "", note = "" }) {
  const response = await fetch(LEAD_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      phone: phone.trim(),
      name: name.trim(),
      plan: plan.trim(),
      note: note.trim(),
      page: location.href,
      ...(await visitorIds()),
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.ok !== true) {
    throw new Error(data.error || "");
  }
}
