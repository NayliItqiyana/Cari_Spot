import { getConnection } from "../config/db.js";

export async function reportCondition({
  userId, placeId, crowdLevel, socketAvailable, wifiSpeed, wifiMbps
}) {
  const conn = await getConnection();
  try {
    await conn.execute(
      `BEGIN
         sp_laporkan_kondisi(
           :userId,
           :placeId,
           :crowdLevel,
           :socketAvailable,
           :wifiSpeed,
           :wifiMbps
         );
       END;`,
      {
        userId,
        placeId,
        crowdLevel,
        socketAvailable,
        wifiSpeed,
        wifiMbps
      }
    );
    await conn.commit();
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    await conn.close();
  }
}
