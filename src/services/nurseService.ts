import { NurseModel, INurse } from "../models/nurse";

export class NurseService {
    async getAll(): Promise<INurse[]> {
        return NurseModel.find().populate("assignedHospitals");
    }

    async getById(id: string): Promise<INurse | null> {
        return NurseModel.findById(id).populate("assignedHospitals");
    }

    async create(data: Partial<INurse>): Promise<INurse> {
        const nurse = new NurseModel(data);
        return nurse.save();
    }

    async update(id: string, data: Partial<INurse>): Promise<INurse | null> {
        return NurseModel.findByIdAndUpdate(id, data, { new: true }).populate("assignedHospitals");
    }

    async delete(id: string): Promise<INurse | null> {
        return NurseModel.findByIdAndDelete(id);
    }


    async getNursesByHospital(hospitalId: string): Promise<INurse[]> {
        return NurseModel.find({
            assignedHospitals: hospitalId
        }).populate("assignedHospitals");
    }

}

export default new NurseService();
