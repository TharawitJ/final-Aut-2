import express from "express"
import {registerDoc,loginDoc,registerUser,loginUser} from "../controllers/auth.controller.js"

const router = express.Router()
console.log(`Path : auth`)

router.post('/register/doctor',registerDoc)
router.post('/login/doctor',loginDoc)
router.post('/register/user',registerUser)
router.post('/login/user',loginUser)

export default router