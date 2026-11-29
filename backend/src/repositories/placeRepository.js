import { getConnection } from "../config/db.js";

export async function listPlaces({ search, categoryId, available }) {
  const conn = await getConnection();
  try {
    const conditions = [];
    const binds = {};

    if (search) {
      conditions.push(`(LOWER(p.place_name) LIKE LOWER(:search) OR LOWER(p.address) LIKE LOWER(:search))`);
      binds.search = `%${search}%`;
    }
    if (categoryId) {
      conditions.push(`p.category_id = :categoryId`);
      binds.categoryId = Number(categoryId);
    }

    if (available === "true") {
      conditions.push(`s.crowd_level = 'SEPI' AND s.socket_available = 'Y'`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const sql = `
      SELECT
        p.place_id AS "place_id",
        p.place_name AS "place_name",
        p.address AS "address",
        p.description AS "description",
        p.latitude AS "latitude",
        p.longitude AS "longitude",
        c.category_name AS "category_name",
        s.crowd_level AS "crowd_level",
        s.socket_available AS "socket_available",
        s.wifi_speed AS "wifi_speed",
        s.average_wifi_mbps AS "average_wifi_mbps",
        s.jumlah_pelapor AS "jumlah_pelapor"
      FROM PLACES p
      JOIN CATEGORIES c ON c.category_id = p.category_id
      LEFT JOIN v_kondisi_terkini s ON s.place_id = p.place_id
      ${where}
      ORDER BY p.place_name
    `;

    const result = await conn.execute(sql, binds);
    return result.rows;
  } finally {
    await conn.close();
  }
}

export async function findPlaceById(placeId) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT
         p.place_id AS "place_id",
         p.place_name AS "place_name",
         p.address AS "address",
         p.description AS "description",
         p.latitude AS "latitude",
         p.longitude AS "longitude",
         c.category_name AS "category_name"
       FROM PLACES p
       JOIN CATEGORIES c ON c.category_id = p.category_id
       WHERE p.place_id = :placeId`,
      { placeId }
    );
    return result.rows[0] || null;
  } finally {
    await conn.close();
  }
}

export async function getPlaceStatus(placeId) {
  const conn = await getConnection();
  try {
    const result = await conn.execute(
      `SELECT
         place_id AS "place_id",
         crowd_level AS "crowd_level",
         socket_available AS "socket_available",
         wifi_speed AS "wifi_speed",
         average_wifi_mbps AS "average_wifi_mbps",
         jumlah_pelapor AS "jumlah_pelapor"
       FROM v_kondisi_terkini
       WHERE place_id = :placeId`,
      { placeId }
    );
    return result.rows[0] || null;
  } finally {
    await conn.close();
  }
}
