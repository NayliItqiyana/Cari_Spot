import oracledb from "oracledb";
import { getConnection } from "../config/db.js";

export async function getActiveCheckin(userId) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT
         c.checkin_id AS "checkin_id",
         c.user_id AS "user_id",
         c.place_id AS "place_id",
         c.checked_in_at AS "checked_in_at",
         c.checked_out_at AS "checked_out_at",
         p.place_name AS "place_name",
         p.address AS "address"
       FROM CHECKINS c
       JOIN PLACES p ON p.place_id = c.place_id
       WHERE c.user_id = :userId
         AND c.checked_out_at IS NULL`,
      { userId }
    );
    return result.rows[0] || null;
  } finally {
    await conn.close();
  }
}

export async function createCheckin(userId, placeId) {
  const conn = await getConnection();
  try {
    const active = await conn.execute(
      `SELECT checkin_id AS "checkin_id"
       FROM CHECKINS
       WHERE user_id = :userId
         AND checked_out_at IS NULL`,
      { userId }
    );

    if (active.rows.length) {
      const error = new Error("User masih memiliki check-in aktif.");
      error.status = 409;
      throw error;
    }

    const result = await conn.execute(
      `INSERT INTO CHECKINS (user_id, place_id)
       VALUES (:userId, :placeId)
       RETURNING checkin_id INTO :checkinId`,
      {
        userId,
        placeId,
        checkinId: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER, maxSize: 20 }
      }
    );

    await conn.commit();
    return result.outBinds.checkinId[0];
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    await conn.close();
  }
}

export async function checkout(userId, checkinId) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `BEGIN sp_checkout(:userId, :checkinId); END;`,
      { userId, checkinId }
    );
    await conn.commit();
    return result;
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    await conn.close();
  }
}
