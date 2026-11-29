export function ok(res, data = null, message = "Operation successful", status = 200) {
  return res.status(status).json({ success: true, message, data });
}

export function fail(res, message = "Request failed", status = 400, details = undefined) {
  const body = { success: false, message };
  if (details !== undefined) body.details = details;
  return res.status(status).json(body);
}

export function oracleMessage(error) {
  return error?.errorNum ? `Oracle error ORA-${error.errorNum}: ${error.message}` : error?.message;
}
