import express from "express";
import { authDocChecker } from "../middlewares/auth.check.js";
import {docGetMe,docUpdate} from "../controllers/doctor.controller.js"
const router = express.Router();
console.log(`doc`);

router.get("/me", authDocChecker,docGetMe);
router.put("/me",authDocChecker, docUpdate)

export default router;
