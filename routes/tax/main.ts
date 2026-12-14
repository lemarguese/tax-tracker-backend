import express from 'express';
import { verifyCookie } from "../../middleware/auth";
import { create, getAll, getById } from "../../controllers/tax/main";
import upload from '../../middleware/upload';
export const router = express.Router();

router.get('/', [verifyCookie], getAll);
router.get('/:taxId', [verifyCookie], getById);


router.post('/', [verifyCookie, upload.array('files')], create);
