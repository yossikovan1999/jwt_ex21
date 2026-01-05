import jwt from "jsonwebtoken";

//==============================================
//                  sign Jwt
//==============================================
export function signJwt(payload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
    expiresIn: "1h",
  });

  return token;
}

//==============================================
//                validate jwt
//==============================================
export function vallidateJwt(token) {
  const payload = jwt.verify(token, process.env.JWT_SECRET_KEY, token);
  return payload;
}
