import { Router, type IRouter, type Request, type Response } from "express";
import { createHmac, timingSafeEqual } from "crypto";

const router: IRouter = Router();

const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 10;
const WINDOW_MS = 5 * 60 * 1000;

function getClientIp(req: Request): string {
  const fwd = req.headers["x-forwarded-for"];
  const raw = Array.isArray(fwd) ? fwd[0] : fwd;
  return raw?.split(",")[0]?.trim() ?? req.socket.remoteAddress ?? "unknown";
}

function checkRateLimit(ip: string): { ok: boolean; waitMin: number } {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record || now > record.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, waitMin: 0 };
  }
  if (record.count >= MAX_ATTEMPTS) {
    const waitMin = Math.ceil((record.resetAt - now) / 60000);
    return { ok: false, waitMin };
  }
  record.count++;
  return { ok: true, waitMin: 0 };
}

router.post("/admin/login", (req: Request, res: Response) => {
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.ok) {
    res.status(429).json({ error: `Trop de tentatives. Réessayez dans ${limit.waitMin} minute${limit.waitMin > 1 ? "s" : ""}.` });
    return;
  }
  const body = req.body as { username?: string; password?: string };
  const username = (body.username ?? "").trim();
  const password = (body.password ?? "").trim();
  const expectedUser = process.env.ADMIN_USERNAME ?? "";
  const expectedPass = process.env.ADMIN_PASSWORD ?? "";

  const userBuf = Buffer.from(username);
  const passBuf = Buffer.from(password);
  const expectedUserBuf = Buffer.from(expectedUser);
  const expectedPassBuf = Buffer.from(expectedPass);

  const userMatch = userBuf.byteLength === expectedUserBuf.byteLength &&
    timingSafeEqual(userBuf, expectedUserBuf);
  const passMatch = passBuf.byteLength === expectedPassBuf.byteLength &&
    timingSafeEqual(passBuf, expectedPassBuf);

  if (!userMatch || !passMatch) {
    req.log.warn({ usernameLen: userBuf.byteLength, expectedLen: expectedUserBuf.byteLength, userMatch, passMatch }, "Failed admin login attempt");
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
