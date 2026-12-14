// TLC customer
import {Schema, model} from 'mongoose';

const TLCCustomerSchema = new Schema({
        firstName: {type: String, required: [true, 'Enter a first name'], trim: true},
        lastName: {type: String, required: [true, 'Enter a last name'], trim: true},
        phone: {type: String, default: ''}, // digits only
        email: {type: String, default: ''},
        tlcLicenseNumber: {type: String},
        fhvLicenseNumber: {type: String},
        tags: {type: [String], default: []},
    }, {timestamps: true}, // createdAt / updatedAt
);

TLCCustomerSchema.index({createdAt: -1});
TLCCustomerSchema.index({tags: 1});

export default model('TLCCustomer', TLCCustomerSchema);
