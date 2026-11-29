import app from "./app.js";
import { env } from "./config/env.js";
import { closeDb, initDb } from "./config/db.js";

async function start() {
  await initDb();
  const server = app.listen(env.port, () => {
    console.log(`Cari Spot API running on http://localhost:${env.port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await closeDb();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
