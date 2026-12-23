import { LEAD_PHONE_URL } from "../data/site";
import { visitorIds } from "./lead";

export async function notifyPhoneClick() {
  const { clientId, yclid } = await visitorIds();
  if (!clientId && !yclid) return;
  const body = JSON.stringify({
    page: location.href,
    clientId,
    yclid,
  });
  try {
    await fetch(LEAD_PHONE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    /* ignore */
  }
}