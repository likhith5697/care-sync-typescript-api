import { Router } from "express";
import HospitalController from "../controllers/hospitalController";
import { validate, HospitalSchema } from "../utils/validate";


const router = Router();

router.get("/", HospitalController.getAll);
router.get("/:id", HospitalController.getById);
router.post("/", validate(HospitalSchema), HospitalController.create);
router.put("/:id", validate(HospitalSchema), HospitalController.update);
router.delete("/:id", HospitalController.delete);

export default router;
