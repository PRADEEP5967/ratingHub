import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config";

export function signToken(payload: object) {
  const options: SignOptions = { expiresIn: env.JWT_EXPIRES_IN as unknown as number } as SignOptions;
  return jwt.sign(payload as any, env.JWT_SECRET as unknown as jwt.Secret, options);
}
