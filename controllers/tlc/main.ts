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
