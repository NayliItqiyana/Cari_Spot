import { fail, ok } from "../utils/http.js";
import { findPlaceById, getPlaceStatus, listPlaces } from "../repositories/placeRepository.js";

export async function getPlaces(req, res, next) {
  try {
    const data = await listPlaces(req.query);
    return ok(res, data);
  } catch (e) {
    next(e);
  }
}

export async function getPlace(req, res, next) {
  try {
    const place = await findPlaceById(Number(req.params.id));
    if (!place) return fail(res, "Tempat tidak ditemukan.", 404);
    const status = await getPlaceStatus(Number(req.params.id));
    return ok(res, { place, status });
  } catch (e) {
    next(e);
  }
}

export async function getStatus(req, res, next) {
  try {
    const status = await getPlaceStatus(Number(req.params.id));
    return ok(res, status);
  } catch (e) {
    next(e);
  }
}
