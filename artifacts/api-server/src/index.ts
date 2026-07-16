import app from "./app";
import { logger } from "./lib/logger";

const requiredEnv = ["ADMIN_USERNAME", "ADMIN_PASSWORD", "SESSION_SECRET"] as const;
for (const key of requiredEnv) {
  if (!process.env[key]) {
    logger.error({ key }, `Required environment variable "${key}" is not set — refusing to start.`);
    process.exit(1);
  }
}

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
});
