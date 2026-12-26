import { invitations } from "./invitations";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

const secret = process.env.RSVP_SESSION_SECRET ?? "";
export const lifetime = 7 * 86400;
function sign(payload: string, pin: string) {
  return createHmac("sha256", secret).update(payload + ":" + pin).digest("hex");
}

export async function issue(pin: string, id?: string) {
  if (secret.length < 32 || !/^\d{4}$/.test(pin) || !(await invitations()).some(g => g.pin === pin)) return;
  const payload = (id ?? randomUUID()) + "." + (Date.now() + lifetime * 1000);
  return payload + "." + sign(payload, pin);
}

export async function verify(value = "") {
  const match = /^([a-f0-9-]{36})\.(\d{13})\.([a-f0-9]{64})$/.exec(value);
  if (secret.length < 32 || !match || Number(match[2]) <= Date.now()) return;
  const [, id, expires, signature] = match;
  const group = (await invitations()).find(g => timingSafeEqual(
    Buffer.from(sign(id + "." + expires, g.pin)), Buffer.from(signature)
  ));
  if (group) return { id, name: group.name };
}

export function browserId(value = "") {
  const [id, signature] = value.split(".");
  if (/^[a-f0-9-]{36}$/.test(id) && sign(id, "browser") === signature) return id;
  return randomUUID();
}

export function browserCookie(id: string) {
  return id + "." + sign(id, "browser");
}
