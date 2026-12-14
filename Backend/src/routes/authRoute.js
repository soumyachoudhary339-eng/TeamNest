import { Router } from "express";
import { getMeController, loginController, registerController } from "../controllers/authController.js";
import { authMiddelware } from "../middleware/authMiddleware.js";


const router = Router()

router.post("/auth/login",loginController )
router.post("/auth/register",registerController)
router.get("/auth/me",authMiddelware,getMeController)


export default router