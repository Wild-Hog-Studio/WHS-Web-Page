import { homedir } from "node:os";
import { mkdir, readdir, readFile, link, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";

export type RSVP = { group?: string; name: string; attending: boolean; count: number };
export const folder = homedir() + "/.wildhog-rsvp-2026";
const key = "wildhog:dinner:2026";
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
export const local = import.meta.env.DEV && !url && !token;

export async function redis(...args: string[]) {
  if (!url || !token) throw new Error("Missing Redis settings");
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error("Redis unavailable");
  const data = await response.json();
  if (data.error || data.result == null) throw new Error("Redis command failed");
  return data.result;
}

export async function hasAnswer(id: string) {
  if (!local) return (await redis("HEXISTS", key, id)) === 1;
  await mkdir(folder, { recursive: true });
  return (await readdir(folder)).includes(id + ".json");
}

export async function save(id: string, answer: RSVP) {
  const value = JSON.stringify(answer);
  if (!local) {
    return (await redis("HSETNX", key, id, value)) === 1;
  }
  await mkdir(folder, { recursive: true });
  const temp = folder + "/" + randomUUID() + ".tmp";
  await writeFile(temp, value);
  try {
    await link(temp, folder + "/" + id + ".json");
    return true;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "EEXIST") return false;
    throw e;
  } finally {
    await rm(temp, { force: true });
  }
}

export type AdminRow = RSVP & { id: string; paid: boolean };
const payments = key + ":paid";
const validId = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;

export async function list(): Promise<AdminRow[]> {
  if (!local) {
    const [entries, paidIds]: [string[], string[]] = await Promise.all([
      redis("HGETALL", key), redis("SMEMBERS", payments)
    ]);
    const paid = new Set(paidIds);
    const rows: AdminRow[] = [];
    for (let i = 0; i < entries.length; i += 2) {
      const id = entries[i];
      rows.push({ ...JSON.parse(entries[i+1]), id, paid: paid.has(id) });
    }
    return rows;
  }
  await mkdir(folder, { recursive: true });
  const files = new Set(await readdir(folder));
  const answers = [...files].filter(f => f.endsWith(".json"));
  return Promise.all(answers.map(async f => {
    const id = f.slice(0, -5);
    const answer = JSON.parse(await readFile(folder + "/" + f, "utf8"));
    return { ...answer, id, paid: files.has(id + ".paid") };
  }));
}

// Keep payments independent of guest edits. Only the authenticated admin calls this.
export async function updatePayment(data: FormData) {
  const id = String(data.get("id"));
  const status = data.get("paid");
  if (!validId.test(id) || (status !== "yes" && status !== "no"))
    return "Datos de pago inválidos.";
  if (!local) {
    if (!await redis("HEXISTS", key, id)) return "No se encontró la respuesta.";
    await redis(status === "yes" ? "SADD" : "SREM", payments, id);
  } else {
    if (!(await readdir(folder)).includes(id + ".json")) return "No se encontró la respuesta.";
    const path = folder + "/" + id + ".paid";
    if (status === "yes") await writeFile(path, "");
    else await rm(path, { force: true });
  }
  return "";
}

export function parseAnswer(data: FormData): RSVP | null {
  const name = data.get("name")?.toString().trim();
  const choice = data.get("choice");
  if (!name || name.length > 100 || (choice !== "yes" && choice !== "no")) return null;
  const attending = choice === "yes";
  const count = attending ? Number(data.get("count")) : 0;
  if (attending && (!Number.isSafeInteger(count) || count < 1)) return null;
  return { name, attending, count };
}


const attempts = new Map<string, number>();
let currentWindow = 0;
export async function allowAttempt(ip: string) {
  const period = Math.floor(Date.now() / 600000);
  if (local) {
    if (currentWindow !== period) {
      attempts.clear();
      currentWindow = period;
    }
    const n = (attempts.get(ip) ?? 0) + 1;
    attempts.set(ip, n);
    return n <= 10;
  }
  const bucket = key + ":attempt:" + period + ":" + ip;
  const n = await redis("INCR", bucket);
  if (n === 1) await redis("EXPIRE", bucket, "610");
  return n <= 10;
}
