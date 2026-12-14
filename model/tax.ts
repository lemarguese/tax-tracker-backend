import { model, Schema } from "mongoose";
import { MARITAL, RELATIONS } from "../utils/customer";

const dependentSchema = new Schema(
    {
      id: {type: String, required: true},
        relation: {type: String, enum: RELATIONS, required: true},
        name: {type: String, required: [true, 'Dependent name is required'], trim: true},
        age: {type: Number, min: 0, max: 120, default: null},
    },
    {_id: false, timestamps: false},
);

const TaxReportsSchema = new Schema({
  url: { type: String, required: true },
  year: {type: Number, required: true},
}, {_id: false, timestamps: false});

const taxCustomerSchema = new Schema(
    {
        name: {type: String, required: [true, 'Name is required'], trim: true},
        marital: {type: String, enum: MARITAL, default: 'single'},
        dmvId: {type: String, default: ''},
        docNumber: {type: String, default: ''},
        email: {type: String, default: ''},
        phone: {type: String, default: ''}, // digits only
            reports: {type: [TaxReportsSchema], default: []},
        dependents: {type: [dependentSchema], default: []},
        tags: {type: [String], default: []},
    },
    {timestamps: true},
);

taxCustomerSchema.index({createdAt: -1});
taxCustomerSchema.index({name: 1});
taxCustomerSchema.index({tags: 1});

export default model('TaxCustomer', taxCustomerSchema);
