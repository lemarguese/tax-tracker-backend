import express from "express";
import { create, getAll, getOne } from "../../controllers/tlc/main";
import { verifyCookie } from "../../middleware/auth";

export const router = express.Router();

router.get("/", verifyCookie, getAll);
router.get('/:tlcCustomerId', verifyCookie, getOne);

router.post("/", verifyCookie, create);
