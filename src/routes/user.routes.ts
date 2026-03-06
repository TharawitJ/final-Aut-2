import express from "express"
import { authUserChecker } from "../middlewares/auth.check.js";
import {userGetMe,userUpdate} from "../controllers/user.controller.js"

const router = express.Router()
console.log(`Path : users`)

router.get('/me',authUserChecker,userGetMe)
router.put('/me',authUserChecker,userUpdate)


export default router