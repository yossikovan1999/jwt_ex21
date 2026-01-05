import { hashPassword, comparePasswords } from "../utils/password.js";
import * as userDal from "../dal/userDal.js";
import { signJwt, vallidateJwt } from "../utils/jwt.js";
import HttpError from "../errors/httpError.js";

//========================================
//                 signUp
//========================================
export async function signUp(username, password) {
  const hashsed = await hashPassword(password);

  //store the hashed password and username into the db.
  await userDal.registerUser(username, hashsed);
}

//========================================
//                login
//========================================
export async function login(username, password) {
  const user = await userDal.getUserByUsername(username);

  if (!user) {
    throw new HttpError("unauthorized", 409);
  }

  const result = await comparePasswords(user.password_hash, password);

  if (!result) {
    throw new HttpError("unauthorized", 409);
  }

  const payload = {
    username: user.username,
    id: user.id,
  };

  const token = signJwt(payload);

  return token;
}
