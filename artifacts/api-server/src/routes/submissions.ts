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

router.patch("/admin/submissions/:id", verifyToken, (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body as { status: string };
  if (!VALID_STATUSES.includes(status as typeof VALID_STATUSES[number])) {
    res.status(400).json({ error: "Statut invalide" });
    return;
  }
  const all = readSubmissions() as Array<Record<string, string>>;
  const idx = all.findIndex(s => s.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "Introuvable" });
    return;
  }
  all[idx] = { ...all[idx], status };
  writeSubmissions(all);
  req.log.info({ id, status }, "Submission status updated");
  res.json({ ok: true });
});

export { verifyToken };
export default router;
