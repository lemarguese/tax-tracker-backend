import { RequestHandler } from "express";
import UserService from "../../services/user/main";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_OPTIONS } from "../../utils/user";

export const login: RequestHandler = async (req, res, next) => {
  try {
    const service = new UserService();
    const data = await service.login(req.body.email, req.body.password);
    res.cookie(AUTH_COOKIE_NAME, data.token, AUTH_COOKIE_OPTIONS).send({ user: data.user });

    res.status(200).send(data);
  } catch (e) {
    next(e);
  }
}

export const register: RequestHandler = async (req, res, next) => {
  try {
    const service = new UserService();
    const data = await service.signup(req.body.email, req.body.password);

    res.status(201).send(data);
  } catch (e) {
    next(e);
  }
}

export const getUserById: RequestHandler = async (req, res, next) => {
  try {
    const service = new UserService();
    const user = await service.getById(req.userId);

    res.status(200).send(user);
  } catch (e) {
    next(e);
  }
}
