import oracledb from "oracledb";
import { env } from "./env.js";

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
oracledb.autoCommit = false;

let pool;

export async function initDb() {
  if (pool) return pool;
  pool = await oracledb.createPool({
    user: env.db.user,
    password: env.db.password,
    connectString: env.db.connectString,
    poolMin: env.db.poolMin,
    poolMax: env.db.poolMax,
    poolIncrement: env.db.poolIncrement
  });
  return pool;
}

export async function getConnection() {
  if (!pool) await initDb();
  return pool.getConnection();
}

export async function closeDb() {
  if (pool) {
    await pool.close(10);
    pool = null;
  }
}
