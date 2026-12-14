import express from "express";
import { getAll } from "../../controllers/tlc/main";

export const router = express.Router();

router.get("/", getAll);
