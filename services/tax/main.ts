import { isValidObjectId } from 'mongoose';
import TaxModel from '../../model/tax';
import { HttpError } from "../../middleware/error";

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;
const SORTABLE = ['createdAt', 'updatedAt', 'name'];
const SEARCHABLE = ['name', 'email', 'phone', 'dmvId', 'docNumber'];
const EDITABLE = [
  'name', 'marital', 'dmvId', 'docNumber', 'email', 'phone',
  'reports', 'dependents', 'tags',
];

export interface TaxGetAllQuery {
  search?: string;                 // matches name, email, phone, dmvId, docNumber
  tags?: string | string[];        // "vip,pending" or ['vip', 'pending'], must have ALL
  marital?: string;
  year?: string | number;          // has a report for this year
  sort?: string;                   // createdAt | updatedAt | name, prefix with "-" for desc
  page?: string | number;
  limit?: string | number;
}

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const toArray = (v?: string | string[]) =>
  (Array.isArray(v) ? v : String(v ?? '').split(','))
    .map((s) => s.trim())
    .filter(Boolean);

const pickEditable = (data: Record<string, any> = {}) => {
  const out: Record<string, any> = {};
  for (const key of EDITABLE) {
    if (data[key] !== undefined) out[key] = data[key];
  }
  if (typeof out.phone === 'string') out.phone = out.phone.replace(/\D/g, ''); // digits only
  return out;
};

const assertId = (id: string) => {
  if (!isValidObjectId(id)) throw new HttpError(400, 'Invalid id');
};

class TaxService {
  TaxModel: typeof TaxModel;

  constructor () {
    this.TaxModel = TaxModel;
  }

  async getAll (q: TaxGetAllQuery = {}) {
    const page = Math.max(parseInt(String(q.page)) || 1, 1);
    const limit = Math.min(Math.max(parseInt(String(q.limit)) || DEFAULT_LIMIT, 1), MAX_LIMIT);

    const filter: Record<string, any> = {};

    const search = q.search?.trim();
    if (search) {
      const or: Record<string, any>[] = SEARCHABLE.map((f) => ({ [f]: new RegExp(escapeRegex(search), 'i') }));
      // phones are stored digits only, so let "(718) 555-1234" still match
      const digits = search.replace(/\D/g, '');
      if (digits.length >= 3) or.push({ phone: new RegExp(digits) });
      filter.$or = or;
    }

    if (q.marital) filter.marital = q.marital;

    const tags = toArray(q.tags);
    if (tags.length) filter.tags = { $all: tags };

    if (q.year && !Number.isNaN(Number(q.year))) filter['reports.year'] = Number(q.year);

    const desc = !q.sort || q.sort.startsWith('-');
    const field = q.sort ? q.sort.replace(/^-/, '') : 'createdAt';
    const sortField = SORTABLE.includes(field) ? field : 'createdAt';
    const sort: Record<string, 1 | -1> = { [sortField]: desc ? -1 : 1, _id: -1 }; // _id keeps paging stable

    const [data, total] = await Promise.all([
      TaxModel.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
      TaxModel.countDocuments(filter),
    ]);

    return { data, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async getOne (id: string) {
    assertId(id);
    const customer = await TaxModel.findById(id).lean();
    if (!customer) throw new HttpError(404, 'Customer not found');
    return customer;
  }

  async create (data: Record<string, any>) {
    console.log(data);
    const wrappedData = { ...data, dependents: JSON.parse(data.dependents), tags: JSON.parse(data.tags) };

    return TaxModel.create(wrappedData);
  }

  async update (id: string, data: Record<string, any>) {
    assertId(id);
    const customer = await TaxModel.findByIdAndUpdate(
      id,
      { $set: pickEditable(data) },
      { new: true, runValidators: true },
    ).lean();
    if (!customer) throw new HttpError(404, 'Customer not found');
    return customer;
  }

  async delete (id: string) {
    assertId(id);
    const customer = await TaxModel.findByIdAndDelete(id).lean();
    if (!customer) throw new HttpError(404, 'Customer not found');
    return { deleted: true, id };
  }
}

export default TaxService;
