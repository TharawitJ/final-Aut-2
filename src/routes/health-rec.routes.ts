import express from "express"
import {healthRecCreate} from "../controllers/health-rec.controller.js"
import {authDocChecker} from "../middlewares/auth.check.js"

const router = express.Router()
console.log(`health-rec`)

router.post('/',authDocChecker,healthRecCreate)
router.get('/',(res,req)=>{
    console.log("abc")
})

export default router
