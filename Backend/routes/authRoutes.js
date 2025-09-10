import { signup, login } from "../controllers/authController.js";
import express from "express"

const router =  express.Router();

router.post('/sign-in',login);
router.post('/sign-up',signup)

export default router