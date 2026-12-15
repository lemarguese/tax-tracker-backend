import { isValidObjectId } from "mongoose";
import TLCCustomerModel from "../../model/tlc";

export interface TLCCustomerInput {
    firstName: string;
    lastName: string;
    phone?: string;
    email?: string;
    tlcLicenseNumber?: string;
    fhvLicenseNumber?: string;
    tags?: string[];
}

// Only these fields can be written from the outside (blocks _id, createdAt, etc.)
const ALLOWED_FIELDS = [
    "firstName",
    "lastName",
    "phone",
    "email",
    "tlcLicenseNumber",
    "fhvLicenseNumber",
    "tags",
] as const;

class TLCCustomerService {
    TLCCustomerModel: typeof TLCCustomerModel;

    constructor() {
        this.TLCCustomerModel = TLCCustomerModel;
    }

    // keeps only allowed fields and stores the phone as digits only (as the schema comment says)
    private sanitize(data: Partial<TLCCustomerInput>): Partial<TLCCustomerInput> {
        const clean = Object.fromEntries(
          ALLOWED_FIELDS.filter((key) => data[key] !== undefined).map((key) => [key, data[key]]),
        ) as Partial<TLCCustomerInput>;

        if (clean.phone !== undefined) clean.phone = clean.phone.replace(/\D/g, "");
        return clean;
    }

    async getAll() {
        return this.TLCCustomerModel.find().sort({ createdAt: -1 }).lean();
    }

    // returns null when the id is malformed or the customer doesn't exist
    async getOne(id: string) {
        if (!isValidObjectId(id)) return null;
        return this.TLCCustomerModel.findById(id).lean();
    }

    async create(data: TLCCustomerInput) {
        return this.TLCCustomerModel.create(this.sanitize(data));
    }

    // returns the updated customer, or null if not found
    async update(id: string, data: Partial<TLCCustomerInput>) {
        if (!isValidObjectId(id)) return null;
        return this.TLCCustomerModel.findByIdAndUpdate(
          id,
          { $set: this.sanitize(data) },
          { new: true, runValidators: true }, // runValidators so "required" rules apply on update too
        ).lean();
    }

    // returns the deleted customer, or null if not found
    async remove(id: string) {
        if (!isValidObjectId(id)) return null;
        return this.TLCCustomerModel.findByIdAndDelete(id).lean();
    }
}

export default TLCCustomerService;
