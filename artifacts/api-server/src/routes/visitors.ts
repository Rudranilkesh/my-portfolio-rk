import { Router, type IRouter } from "express";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";

const router: IRouter = Router();

const DATA_DIR = join(process.cwd(), "data");
const FILE = join(DATA_DIR, "visitors.json");

function readCount(): number {
  try {
    if (!existsSync(FILE)) return 0;
    const raw = readFileSync(FILE, "utf-8");
    return JSON.parse(raw).count ?? 0;
  } catch {
    return 0;
  }
}

function writeCount(n: number) {
  try {
    if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
    writeFileSync(FILE, JSON.stringify({ count: n, updatedAt: new Date().toISOString() }), "utf-8");
  } catch {
    /* ignore write errors */
  }
}

/* GET /api/visitors — return current count without incrementing */
router.get("/visitors", (_req, res) => {
  res.json({ count: readCount() });
});

/* POST /api/visitors/hit — increment and return new count */
router.post("/visitors/hit", (_req, res) => {
  const next = readCount() + 1;
  writeCount(next);
  res.json({ count: next });
});

export default router;
