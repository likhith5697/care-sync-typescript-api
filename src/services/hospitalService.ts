import { HospitalModel, IHospital } from "../models/hospital";

export class HospitalService {
    async getAll(): Promise<IHospital[]> {
        return HospitalModel.find();
    }

    async getById(id: string): Promise<IHospital | null> {
        return HospitalModel.findById(id);
    }

    async create(data: Partial<IHospital>): Promise<IHospital> {
        const hospital = new HospitalModel(data);
        return hospital.save();
    }


    async update(id: string, data: Partial<IHospital>): Promise<IHospital | null> {
        return HospitalModel.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id: string): Promise<IHospital | null> {
        return HospitalModel.findByIdAndDelete(id);
    }


}

export default new HospitalService();