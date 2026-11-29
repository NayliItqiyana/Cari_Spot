import { fail, oracleMessage } from "../utils/http.js";

export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err?.errorNum === 1) {
    return fail(res, "Data sudah ada atau melanggar unique constraint.", 409);
  }

  if (err?.errorNum >= 20000 && err?.errorNum <= 20999) {
    return fail(res, oracleMessage(err), 400);
  }

  return fail(
    res,
    process.env.NODE_ENV === "production" ? "Internal server error" : (err.message || "Internal server error"),
    500
  );
}
