import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import { createHmac, timingSafeEqual } from "crypto";
import {
  getAllSubmissions,
  insertSubmission,
  updateSubmission,
  deleteSubmission,
} from "@workspace/db";

const router: IRouter = Router();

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
  if (age > 86400000 * 7) {
    res.status(401).json({ error: "Token expired" });
    return;
  }
  next();
}

const VALID_STATUSES = ["Nouveau", "Contacté", "Qualifié", "Non qualifié", "Perdu", "Converti"] as const;
const VALID_TYPES = ["Restauration", "Corporatif", "Chantier / Atelier", "Médical / Santé", "Hôtellerie", "Autre"] as const;

router.post("/submissions", async (req: Request, res: Response) => {
  const body = req.body as Record<string, string>;
  const entry = {
    id: Date.now().toString(),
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
  await insertSubmission(entry);
  req.log.info({ id: entry.id }, "Submission saved");
  res.status(201).json({ ok: true });
});

router.get("/admin/submissions", verifyToken, async (_req: Request, res: Response) => {
  const rows = await getAllSubmissions();
  res.json(rows);
});

router.patch("/admin/submissions/:id", verifyToken, async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const body = req.body as Record<string, string>;

  const updates: Partial<{ status: string; type: string; notes: string }> = {};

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
  if (body.notes !== undefined) {
    updates.notes = String(body.notes).slice(0, 4000);
  }
  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: "Aucun champ valide à modifier" });
    return;
  }

  const found = await updateSubmission(id, updates);
  if (!found) {
    res.status(404).json({ error: "Introuvable" });
    return;
  }

  req.log.info({ id, ...updates }, "Submission updated");
  res.json({ ok: true });
});

router.delete("/admin/submissions/:id", verifyToken, async (req: Request, res: Response) => {
  const id = String(req.params.id);

  const found = await deleteSubmission(id);
  if (!found) {
    res.status(404).json({ error: "Introuvable" });
    return;
  }

  req.log.info({ id }, "Submission deleted");
  res.json({ ok: true });
});

export { verifyToken };
export default router;
