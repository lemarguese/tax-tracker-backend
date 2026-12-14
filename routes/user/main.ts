import express from 'express';
import { getUserById, login, register } from "../../controllers/user/main";
import { verifyCookie } from "../../middleware/auth";
export const router = express.Router();

router.get('/me', verifyCookie, getUserById);
router.post('/login', login);
router.post('/register', register);
