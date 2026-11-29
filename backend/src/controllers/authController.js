import bcrypt from "bcryptjs";
import { createUser, findUserByEmail, findUserById } from "../repositories/authRepository.js";
import { signUser } from "../utils/jwt.js";
import { fail, ok } from "../utils/http.js";

export async function register(req, res, next) {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password || password.length < 6) {
      return fail(res, "Nama, email, dan password minimal 6 karakter wajib diisi.");
    }

    const existing = await findUserByEmail(email.trim());
    if (existing) return fail(res, "Email sudah terdaftar.", 409);

    const passwordHash = await bcrypt.hash(password, 12);
    const userId = await createUser({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      passwordHash
    });

    const user = await findUserById(userId);
    const token = signUser(user);

    return ok(res, { token, user }, "Registrasi berhasil", 201);
  } catch (e) {
    next(e);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return fail(res, "Email dan password wajib diisi.");

    const user = await findUserByEmail(email.trim());
    if (!user) return fail(res, "Email atau password salah.", 401);

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return fail(res, "Email atau password salah.", 401);

    const safeUser = {
      user_id: user.user_id,
      full_name: user.full_name,
      email: user.email,
      points: user.points,
      created_at: user.created_at
    };

    return ok(res, { token: signUser(safeUser), user: safeUser }, "Login berhasil");
  } catch (e) {
    next(e);
  }
}

export async function me(req, res, next) {
  try {
    const user = await findUserById(req.user.sub);
    if (!user) return fail(res, "User tidak ditemukan.", 404);
    return ok(res, user);
  } catch (e) {
    next(e);
  }
}
