import { Router } from "express";
import NurseController from "../controllers/nurseController";
import { validate, NurseSchema } from "../utils/validate";

const router = Router();

router.get("/", NurseController.getAll);
router.get("/:id", NurseController.getById);
router.post("/", validate(NurseSchema), NurseController.create);
router.put("/:id", validate(NurseSchema), NurseController.update);
router.delete("/:id", NurseController.delete);
router.get("/hospital/:hospitalId", NurseController.getNursesByHospital);

export default router;
