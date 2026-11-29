import { fail, ok } from "../utils/http.js";
import { getPoints, getPointHistory } from "../repositories/pointsRepository.js";

export async function points(req, res, next) {
  try {
    const data = await getPoints(req.user.sub);
    if (!data) return fail(res, "User tidak ditemukan.", 404);
    return ok(res, data);
  } catch (e) {
    next(e);
  }
}

export async function history(req, res, next) {
  try {
    return ok(res, await getPointHistory(req.user.sub));
  } catch (e) {
    next(e);
  }
}
