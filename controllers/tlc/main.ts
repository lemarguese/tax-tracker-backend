import { RequestHandler } from "express";
import TLCCustomerService from "../../services/tlc/main";

export const getAll: RequestHandler = async (req, res, next) => {
  try {
    const tlcCustomerService = new TLCCustomerService();
    const allTlcCustomers = await tlcCustomerService.getAll();

    res.status(200).send(allTlcCustomers);
  } catch (e: unknown) {
    next(e);
  }
}

export const getOne: RequestHandler = async (req, res, next) => {
  try {
    const tlcCustomerService = new TLCCustomerService();
    const tlcCustomerById = await tlcCustomerService.getOne(req.params.tlcCustomerId);

    res.status(200).send(tlcCustomerById);
  } catch (e) {
    next(e);
  }
}

export const create: RequestHandler = async (req, res, next) => {
  try {
    const tlcCustomerService = new TLCCustomerService();
    const newTlcCustomer = await tlcCustomerService.create(req.body);

    res.status(201).send(newTlcCustomer);
  } catch (e) {
    next(e);
  }
}
