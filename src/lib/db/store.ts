import fs from "fs";
import path from "path";
import type { DatabaseSchema } from "@/types/database";
import { createInitialDatabaseState } from "./seed-data";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "lynx-db.json");

let memoryStore: DatabaseSchema | null = null;
let isTestIsolatedMode = false;

export function enableTestIsolationMode(): void {
  isTestIsolatedMode = true;
  memoryStore = createInitialDatabaseState();
}

export function resetDatabaseForTests(): DatabaseSchema {
  isTestIsolatedMode = true;
  memoryStore = createInitialDatabaseState();
  return memoryStore;
}

export function getDb(): DatabaseSchema {
  if (isTestIsolatedMode && memoryStore) {
    return memoryStore;
  }

  if (memoryStore) {
    return memoryStore;
  }

  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      const parsed = JSON.parse(raw) as DatabaseSchema;
      if (parsed && Array.isArray(parsed.courses) && parsed.courses.length >= 8) {
        if (!Array.isArray(parsed.instructor_applications)) {
          parsed.instructor_applications = [];
        }
        memoryStore = parsed;
        return memoryStore;
      }
    }
  } catch {
    // Fallback to initial seed state if disk read fails (e.g. serverless read-only filesystem)
  }

  memoryStore = createInitialDatabaseState();
  saveDb(memoryStore);
  return memoryStore;
}

export function saveDb(db: DatabaseSchema): void {
  memoryStore = db;
  if (isTestIsolatedMode) {
    // Test 21 : Les environnements de test/prévisualisation isolés ne modifient jamais le disque de production
    return;
  }
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Sur Vercel Serverless en l'absence de clés Supabase, memoryStore maintient l'état durant le cycle de vie de l'instance
  }
}
