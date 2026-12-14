import TLCCustomerModel from "../../model/tlc";

class TLCCustomerService {
    TLCCustomerModel: typeof TLCCustomerModel;

    constructor() {
        this.TLCCustomerModel = TLCCustomerModel;
    }

    async getAll() {
        return this.TLCCustomerModel.find();
    }

    async getOne(id: number) {}
    async create (data: any) {}
    async update(id: number, data: any) {}
}

export default TLCCustomerService;
