import { getConnection } from "../config/db.js";

export async function getPoints(userId) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT
         user_id AS "user_id",
         full_name AS "full_name",
         points AS "points"
       FROM USERS
       WHERE user_id = :userId`,
      { userId }
    );
    return result.rows[0] || null;
  } finally {
    await conn.close();
  }
}

export async function getPointHistory(userId) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT
         point_log_id AS "point_log_id",
         points_change AS "points_change",
         description AS "description",
         created_at AS "created_at"
       FROM POINT_LOG
       WHERE user_id = :userId
       ORDER BY point_log_id DESC`,
      { userId }
    );
    return result.rows;
  } finally {
    await conn.close();
  }
}
