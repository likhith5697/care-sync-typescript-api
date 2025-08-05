import mongoose, { Document, Schema, Types } from "mongoose";

import { IHospital } from "./hospital";

export interface INurse extends Document {
    name: string,
    email: string,
    assignedHospital: Types.ObjectId[];
}


const NurseSchema = new Schema<INurse>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    assignedHospital: [{
        type: Schema.Types.ObjectId, ref: "Hospital"
    }]
}, { timestamps: true })

export const NurseModel = mongoose.model<INurse>("Nurse", NurseSchema);