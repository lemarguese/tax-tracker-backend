// types/tax.ts
import { Types } from 'mongoose';
import { MARITAL, RELATIONS } from '../utils/customer';

// For this to work, add `as const` in utils/customer:
// export const RELATIONS = ['spouse', 'child', ...] as const;
export type Relation = (typeof RELATIONS)[number];
export type Marital = (typeof MARITAL)[number];

export interface IDependent {
  relation: Relation;
  name: string;
  age: number | null;
}

export interface ITaxReport {
  url: string;
  year: number;
}

export interface ITaxCustomer {
  name: string;
  marital: Marital;
  dmvId: string;
  docNumber: string;
  email: string;
  phone: string; // digits only
  reports: ITaxReport[];
  dependents: IDependent[];
  tags: string[];
}

// What a document from the DB looks like (includes _id + timestamps)
export interface ITaxCustomerDoc extends ITaxCustomer {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// What the frontend gets after JSON serialization
export interface TaxCustomerDTO extends ITaxCustomer {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// For create/update request bodies
export type TaxCustomerInput = Partial<ITaxCustomer> & Pick<ITaxCustomer, 'name'>;
export type TaxCustomerUpdate = Partial<ITaxCustomer>;
