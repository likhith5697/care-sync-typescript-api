import { Request, Response, NextFunction } from "express";
import NurseService from "../services/nurseService";

export class NurseController {
    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const nurses = await NurseService.getAll();
            res.status(200).json({ data: nurses });
        } catch (error) {
            next(error);
        }
    }

    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const nurse = await NurseService.getById(req.params.id);
            if (!nurse) return res.status(404).json({ message: "Nurse not found" });
            res.status(200).json({ data: nurse });
        } catch (error) {
            next(error);
        }
    }

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const newNurse = await NurseService.create(req.body);
            res.status(201).json({ data: newNurse });
        } catch (error) {
            next(error);
        }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const updated = await NurseService.update(req.params.id, req.body);
            if (!updated) return res.status(404).json({ message: "Nurse not found" });
            res.status(200).json({ data: updated });
        } catch (error) {
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const deleted = await NurseService.delete(req.params.id);
            if (!deleted) return res.status(404).json({ message: "Nurse not found" });
            res.status(200).json({ message: "Nurse deleted successfully" });
        } catch (error) {
            next(error);
        }
    }

    async getNursesByHospital(req: Request, res: Response, next: NextFunction) {
        try {
            const hospitalId = req.params.hospitalId;
            const nurses = await NurseService.getNursesByHospital(hospitalId);
            res.status(200).json({ data: nurses });
        } catch (error) {
            next(error);
        }
    }
}

export default new NurseController();
