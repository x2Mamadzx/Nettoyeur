import { Router, type IRouter, type Request, type Response } from "express";
import { createHmac, timingSafeEqual } from "crypto";

const router: IRouter = Router();

router.post("/admin/login", (req: Request, res: Response) => {
  const { username, password } = req.body as { username: string; password: string };
  const expectedUser = process.env.ADMIN_USERNAME ?? "";
  const expectedPass = process.env.ADMIN_PASSWORD ?? "";

  const userMatch = username?.length === expectedUser.length &&
    timingSafeEqual(Buffer.from(username), Buffer.from(expectedUser));
  const passMatch = password?.length === expectedPass.length &&
    timingSafeEqual(Buffer.from(password), Buffer.from(expectedPass));

  if (!userMatch || !passMatch) {
    req.log.warn("Failed admin login attempt");
    res.status(401).json({ error: "Identifiants invalides" });
    return;
  }

  const secret = process.env.SESSION_SECRET ?? "fallback";
  const ts = Date.now().toString();
  const sig = createHmac("sha256", secret).update(ts).digest("hex");
  const token = `${ts}.${sig}`;

  req.log.info("Admin login successful");
  res.json({ token });
});

export default router;
