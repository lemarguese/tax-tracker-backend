import { RequestHandler } from "express";
import TaxService from "../../services/tax/main";
import DocumentService from "../../services/document/main";

export const create: RequestHandler = async (req, res, next) => {
  try {
    const service = new TaxService();
    const documentService = new DocumentService();
    const { years, ...body } = req.body;

    if (req.files && Array.isArray(req.files)) {
      const reports = await Promise.all(req.files.map((f, i) => documentService.upload(f, `${body.dmvId}/${years[i]}`)));
      body.reports = reports.map((r, i) => ({
        year: years[i],
        url: r
      }));
    }

    const taxCustomer = await service.create(body);

    res.status(201).send(taxCustomer);
  } catch (error) {
    next(error);
  }
}

export const getAll: RequestHandler = async (req, res, next) => {
  try {
    const service = new TaxService();
    const customers = await service.getAll();

    res.status(200).send(customers);
  } catch (e) {
    next(e);
  }
}

export const getById: RequestHandler = async (req, res, next) => {
  try {
    const service = new TaxService();
    const customerById = await service.getOne(req.params.taxId as string);

    res.status(200).send(customerById);
  } catch (e) {
    next(e);
  }
}
