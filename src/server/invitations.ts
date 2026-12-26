import { randomInt, randomUUID } from "node:crypto";
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { local, folder, redis } from "./dinner";

export type Invitation = { name: string; pin: string; created: number; sent: number };
const key = "wildhog:dinner:2026:invitations";
const dir = folder + "/invitations";

export async function invitations(): Promise<Invitation[]> {
  let values: string[];
  if (local) {
    await mkdir(dir, { recursive: true });
    const files = (await readdir(dir)).filter(f => /^\d{4}\.json$/.test(f));
    values = await Promise.all(files.map(f => readFile(dir + "/" + f, "utf8")));
  } else {
    values = await redis("HVALS", key);
  }
  return values.map((value): Invitation => JSON.parse(value)).sort((a,b) => b.created - a.created || a.name.localeCompare(b.name, "es"));
}

async function persist(group: Invitation, create: boolean) {
  const value = JSON.stringify(group);
  if (!local) {
    const result = await redis(create ? "HSETNX" : "HSET", key, group.pin, value);
    return !create || result === 1;
  }
  const path = dir + "/" + group.pin + ".json";
  if (create) {
    try { await writeFile(path, value, { flag: "wx" }); }
    catch (e) { if ((e as NodeJS.ErrnoException).code === "EEXIST") return false; throw e; }
  } else {
    const tmp = dir + "/" + randomUUID() + ".tmp";
    await writeFile(tmp, value);
    await rename(tmp, path);
  }
  return true;
}

export async function updateInvitations(data: FormData) {
  const groups = await invitations();
  const action = data.get("action");
  if (action === "create") {
    const name = String(data.get("name") ?? "").replace(/\s+/g, " ").trim();
    if (!name || name.length > 70) return "Escribe un título de hasta 70 caracteres.";
    if (groups.some(g => g.name.localeCompare(name,"es",{sensitivity:"base"}) === 0))
      return "Ese título ya existe. Elige otro para distinguir los grupos.";
    const used = new Set(groups.map(g => g.pin));
    const available = Array.from({length:9000}, (_,i) => String(i+1000)).filter(p => !used.has(p));
    while (available.length) {
      const [pin] = available.splice(randomInt(available.length), 1);
      if (await persist({name,pin,created:Date.now(),sent:0}, true)) return "";
    }
    return "No quedan PIN disponibles.";
  }
  const group = groups.find(g => g.pin === data.get("pin"));
  if (!group || (action !== "sent" && action !== "undo")) return "Invitación inválida.";
  await persist({...group, sent: action === "sent" ? group.sent || Date.now() : 0}, false);
  return "";
}
