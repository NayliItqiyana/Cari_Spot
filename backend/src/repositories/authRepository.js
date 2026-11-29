import oracledb from "oracledb";
import { getConnection } from "../config/db.js";

export async function findUserByEmail(email) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT
         user_id AS "user_id",
         full_name AS "full_name",
         email AS "email",
         password_hash AS "password_hash",
         points AS "points",
         created_at AS "created_at"
       FROM USERS
       WHERE LOWER(email) = LOWER(:email)`,
      { email }
    );
    return result.rows[0] || null;
  } finally {
    await conn.close();
  }
}

export async function findUserById(userId) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT
         user_id AS "user_id",
         full_name AS "full_name",
         email AS "email",
         points AS "points",
         created_at AS "created_at"
       FROM USERS
       WHERE user_id = :userId`,
      { userId }
    );
    return result.rows[0] || null;
  } finally {
    await conn.close();
  }
}

export async function createUser({ fullName, email, passwordHash }) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `INSERT INTO USERS (full_name, email, password_hash)
       VALUES (:fullName, :email, :passwordHash)
       RETURNING user_id INTO :userId`,
      {
        fullName,
        email,
        passwordHash,
        userId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER, maxSize: 20 }
      }
    );
    await conn.commit();
    return result.outBinds.userId[0];
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    await conn.close();
  }
}
