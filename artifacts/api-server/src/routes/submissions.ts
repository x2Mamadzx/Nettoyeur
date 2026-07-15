import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { createHmac, timingSafeEqual } from "crypto";
import fs from "fs";
import path from "path";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const workspaceRoot = process.cwd().endsWith(path.join("artifacts", "api-server"))
  ? path.resolve(process.cwd(), "../..")
  : process.cwd();

const dataFile = path.resolve(workspaceRoot, "artifacts/api-server/data/submissions.json");

function readSubmissions(): object[] {
  try {
    const raw = fs.readFileSync(dataFile, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeSubmissions(data: object[]) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function verifyToken(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const token = auth.slice(7);
  const secret = process.env.SESSION_SECRET ?? "fallback";
  const [ts, sig] = token.split(".");
  if (!ts || !sig) {
    res.status(401).json({ error: "Invalid token" });
    return;
  }
  const expected = createHmac("sha256", secret).update(ts).digest("hex");
  try {
    const sigBuf = Buffer.from(sig, "hex");
    const expBuf = Buffer.from(expected, "hex");
    if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
      res.status(401).json({ error: "Invalid token" });
      return;
    }
  } catch {
    res.status(401).json({ error: "Invalid token" });
    return;
  }
  const age = Date.now() - Number(ts);
  if (age > 86400000) {
    res.status(401).json({ error: "Token expired" });
    return;
  }
  next();
}

const VALID_STATUSES = ["Nouveau", "Contacté", "Qualifié", "Non qualifié", "Perdu", "Converti"] as const;

router.post("/submissions", (req: Request, res: Response) => {
  const body = req.body as Record<string, string>;
  const entry = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    status: "Nouveau",
    entreprise: body.entreprise ?? "",
    type: body.type ?? "",
    employes: body.employes ?? "",
    frequence: body.frequence ?? "",
    contact: body.contact ?? "",
    email: body.email ?? "",
    telephone: body.telephone ?? "",
    notes: body.notes ?? "",
  };
  const all = readSubmissions();
  all.unshift(entry);
  writeSubmissions(all);
  req.log.info({ id: entry.id }, "Submission saved");
  res.status(201).json({ ok: true });
});

router.get("/admin/submissions", verifyToken, (_req: Request, res: Response) => {
  const all = readSubmissions() as Array<Record<string, string>>;
  const withStatus = all.map(s => ({ status: "Nouveau", ...s }));
  res.json(withStatus);
});

const VALID_TYPES = ["Restauration", "Corporatif", "Chantier / Atelier", "Médical / Santé", "Hôtellerie", "Autre"] as const;
const EDITABLE_FIELDS = ["status", "type"] as const;

router.patch("/admin/submissions/:id", verifyToken, (req: Request, res: Response) => {
  const { id } = req.params;
  const body = req.body as Record<string, string>;
  const all = readSubmissions() as Array<Record<string, string>>;
  const idx = all.findIndex(s => s.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "Introuvable" });
    return;
  }
  const updates: Record<string, string> = {};
  if (body.status !== undefined) {
    if (!VALID_STATUSES.includes(body.status as typeof VALID_STATUSES[number])) {
      res.status(400).json({ error: "Statut invalide" });
      return;
    }
    updates.status = body.status;
  }
  if (body.type !== undefined) {
    if (!VALID_TYPES.includes(body.type as typeof VALID_TYPES[number])) {
      res.status(400).json({ error: "Type invalide" });
      return;
    }
    updates.type = body.type;
  }
  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: "Aucun champ valide à modifier" });
    return;
  }
  all[idx] = { ...all[idx], ...updates };
  writeSubmissions(all);
  req.log.info({ id, ...updates }, "Submission updated");
  res.json({ ok: true });
});

void EDITABLE_FIELDS;

router.delete("/admin/submissions/:id", verifyToken, (req: Request, res: Response) => {
  const { id } = req.params;
  const all = readSubmissions() as Array<Record<string, string>>;
  const idx = all.findIndex(s => s.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "Introuvable" });
    return;
  }
  all.splice(idx, 1);
  writeSubmissions(all);
  req.log.info({ id }, "Submission deleted");
  res.json({ ok: true });
});

export { verifyToken };
export default router;
