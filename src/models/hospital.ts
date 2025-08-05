import mongoose, { Document, Schema } from "mongoose";

export interface IHospital extends Document {
    name: string;
    address: string
}

const HospitalSchema = new Schema<IHospital>({
    name: { type: String, required: true },
    address: { type: String, required: true }
},
    { timestamps: true }
)


export const HospitalModel = mongoose.model<IHospital>("Hospital", HospitalSchema);