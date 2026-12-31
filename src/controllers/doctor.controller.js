import { findDoctors } from '../models/doctor.model.js';

export async function searchDoctors(req, res) {
  res.json(await findDoctors(req.query.specialization));
}