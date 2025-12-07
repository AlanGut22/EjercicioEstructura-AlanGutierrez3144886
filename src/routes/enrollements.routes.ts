import { Router } from "express";

import {
	getAllEnrollements,
	getEnrollementById,
	createEnrollement,
	updateEnrollement,
	deleteEnrollement
} from "../controllers/enrollements.controller";

const router = Router()

router.get("/", getAllEnrollements)
router.get("/:id", getEnrollementById)
router.post("/", createEnrollement)
router.patch("/:id", updateEnrollement)
router.delete("/:id", deleteEnrollement)

export default router;