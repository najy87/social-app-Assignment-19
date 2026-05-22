import { BadRequestException } from "../common";
import { JwtPayload, verify } from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET } from "../config";

export const isAuthGql = (context: any) => {
  const authorization = context.headers.authorization;
  const token = authorization?.split(" ")[1];
  if (!token) throw new BadRequestException("token is required");
  return verify(token, ACCESS_TOKEN_SECRET) as JwtPayload;
};
