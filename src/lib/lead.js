import { LEAD_URL } from "../data/site";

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
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.ok !== true) {
    throw new Error(data.error || "");
  }
}
