import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signUser(user) {
  return jwt.sign(
    { sub: String(user.user_id), email: user.email, name: user.full_name },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );
}

export function verifyToken(token) {
  return jwt.verify(token, env.jwt.secret);
}
