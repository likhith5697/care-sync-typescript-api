import { Request, Response, NextFunction } from "express";
import HospitalService from "../services/hospitalService";


export class HospitalController {
    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const hospitals = await HospitalService.getAll();
            res.status(200).json({ data: hospitals });
        }
        catch (error) {
            next(error);
        }
    }


    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const hospital = await HospitalService.getById(req.params.id);
            if (!hospital) return res.status(404).json({ message: "Hospital not found" });
            res.status(200).json({ data: hospital });
        } catch (error) {
            next(error);
        }
    }

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const newHospital = HospitalService.create(req.body);
            res.status(200).send({ data: newHospital });
        }
        catch (error) {
            next(error);
        }
    }


    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const updated = await HospitalService.update(req.params.id, req.body);
            if (!updated) {
                res.status(404).json({ message: "Hospital Not found" });
            }
            res.status(200).json({ data: updated });
        }
        catch (error) {
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const deleted = await HospitalService.delete(req.params.id);
            if (!deleted) return res.status(404).json({ message: "Hospital not found" });
            res.status(200).json({ message: "Hospital deleted successfully" });
        } catch (error) {
            next(error);
        }
    }
}

export default new HospitalController();
