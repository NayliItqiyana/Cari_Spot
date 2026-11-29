import { fail, ok } from "../utils/http.js";
import { reportCondition } from "../repositories/reportRepository.js";

const crowdValues = new Set(["SEPI", "SEDANG", "RAMAI"]);
const socketValues = new Set(["Y", "N"]);
const wifiValues = new Set(["LAMBAT", "SEDANG", "CEPAT"]);

export async function createReport(req, res, next) {
  try {
    const placeId = Number(req.params.placeId);
    const { crowdLevel, socketAvailable, wifiSpeed, wifiMbps } = req.body;

    if (!Number.isInteger(placeId)) return fail(res, "placeId tidak valid.");
    if (!crowdValues.has(crowdLevel)) return fail(res, "crowdLevel harus SEPI, SEDANG, atau RAMAI.");
    if (!socketValues.has(socketAvailable)) return fail(res, "socketAvailable harus Y atau N.");
    if (!wifiValues.has(wifiSpeed)) return fail(res, "wifiSpeed harus LAMBAT, SEDANG, atau CEPAT.");

    const mbps = Number(wifiMbps);
    if (!Number.isFinite(mbps) || mbps < 0) return fail(res, "wifiMbps harus berupa angka >= 0.");

    await reportCondition({
      userId: req.user.sub,
      placeId,
      crowdLevel,
      socketAvailable,
      wifiSpeed,
      wifiMbps: mbps
    });

    return ok(res, null, "Laporan kondisi berhasil dikirim", 201);
  } catch (e) {
    next(e);
  }
}
