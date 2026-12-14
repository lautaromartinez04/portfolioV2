import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type ContactStatus = "nuevo" | "leido" | "respondido" | "archivado";

export interface ContactEmailLog {
  smtpConfigured: boolean;
  autoReplySent: boolean;
  ownerNotified: boolean;
  error?: string;
}

export interface ContactSubmission {
  id: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  detalle: string;
  status: ContactStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
  ip?: string;
  emailLog: ContactEmailLog;
}

export interface CreateContactInput {
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  detalle: string;
  ip?: string;
  emailLog: ContactEmailLog;
}

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");
const CONTACTS_FILE = path.join(DATA_DIR, "contacts.json");

// Cola simple para serializar escrituras en disco y evitar condiciones de carrera
let writeChain: Promise<unknown> = Promise.resolve();

function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = writeChain.then(task, task);
  writeChain = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function ensureStoreFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(CONTACTS_FILE);
  } catch {
    await fs.writeFile(CONTACTS_FILE, "[]\n", "utf8");
  }
}

async function readAllUnsafe(): Promise<ContactSubmission[]> {
  await ensureStoreFile();
  const raw = await fs.readFile(CONTACTS_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactSubmission[]) : [];
  } catch {
    return [];
  }
}

async function writeAllUnsafe(items: ContactSubmission[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpFile = `${CONTACTS_FILE}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  await fs.writeFile(tmpFile, `${JSON.stringify(items, null, 2)}\n`, "utf8");
  await fs.rename(tmpFile, CONTACTS_FILE);
}

export async function listContacts(): Promise<ContactSubmission[]> {
  const items = await readAllUnsafe();
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createContact(
  input: CreateContactInput
): Promise<ContactSubmission> {
  return enqueueWrite(async () => {
    const items = await readAllUnsafe();
    const now = new Date().toISOString();
    const entry: ContactSubmission = {
      id: crypto.randomUUID(),
      nombre: input.nombre,
      apellido: input.apellido,
      telefono: input.telefono,
      email: input.email,
      detalle: input.detalle,
      status: "nuevo",
      notes: "",
      createdAt: now,
      updatedAt: now,
      ip: input.ip,
      emailLog: input.emailLog,
    };
    items.unshift(entry);
    await writeAllUnsafe(items);
    return entry;
  });
}

export async function updateContact(
  id: string,
  patch: Partial<Pick<ContactSubmission, "status" | "notes" | "emailLog">>
): Promise<ContactSubmission | null> {
  return enqueueWrite(async () => {
    const items = await readAllUnsafe();
    const idx = items.findIndex((item) => item.id === id);
    if (idx === -1) return null;

    const updated: ContactSubmission = {
      ...items[idx],
      ...(patch.status !== undefined ? { status: patch.status } : {}),
      ...(patch.notes !== undefined ? { notes: patch.notes } : {}),
      ...(patch.emailLog !== undefined ? { emailLog: patch.emailLog } : {}),
      updatedAt: new Date().toISOString(),
    };
    items[idx] = updated;
    await writeAllUnsafe(items);
    return updated;
  });
}

export async function deleteContact(id: string): Promise<boolean> {
  return enqueueWrite(async () => {
    const items = await readAllUnsafe();
    const next = items.filter((item) => item.id !== id);
    if (next.length === items.length) return false;
    await writeAllUnsafe(next);
    return true;
  });
}
