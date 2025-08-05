import { z, ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";

export const HospitalSchema = z.object({
    name: z.string().min(1, "Hospital name is required"),
    address: z.string().min(1, "Address is required")
})


export const NurseSchema = z.object({
    name: z.string().min(1, "Nurse name is required"),
    email: z.string().email("Invalid email address"),
    assignedHospitals: z.array(z.string().optional())
})

export const validate = (schema: ZodSchema<any>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = schema.parse(req.body);
            next();
        } catch (error) {
            return res.status(400).json({
                message: "Validation failed",
                errors: error,
            });
        }
    };
};
