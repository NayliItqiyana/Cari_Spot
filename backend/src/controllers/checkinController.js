import { fail, ok } from "../utils/http.js";
import { createCheckin, getActiveCheckin, checkout } from "../repositories/checkinRepository.js";

export async function active(req, res, next) {
  try {
    return ok(res, await getActiveCheckin(req.user.sub));
  } catch (e) {
    next(e);
  }
}

export async function checkin(req, res, next) {
  try {
    const placeId = Number(req.body.placeId);
    if (!Number.isInteger(placeId)) return fail(res, "placeId tidak valid.");

    const id = await createCheckin(req.user.sub, placeId);
    return ok(res, { checkinId: id }, "Check-in berhasil", 201);
  } catch (e) {
    if (e.status) return fail(res, e.message, e.status);
    next(e);
  }
}

export async function doCheckout(req, res, next) {
  try {
    const checkinId = Number(req.params.id);
    await checkout(req.user.sub, checkinId);
    return ok(res, null, "Checkout berhasil");
  } catch (e) {
    next(e);
  }
}
