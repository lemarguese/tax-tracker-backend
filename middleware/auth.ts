import { AUTH_COOKIE_NAME } from "../utils/user";
import { RequestHandler } from "express";
import UserService from "../services/user/main";

export const verifyCookie: RequestHandler = (req, res, next) => {
  const service = new UserService();

  req.userId = service.verifyToken(req.cookies[AUTH_COOKIE_NAME]);

  next();
}
