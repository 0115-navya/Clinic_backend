import { getProfile, updateProfile } from '../models/patient.model.js';
import { hasAccess } from '../models/appointment.model.js';
import { listReports } from '../models/report.model.js';

const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export async function getMyProfile(req, res) {
  res.json(await getProfile(req.user.id));  
}

export async function updateMyProfile(req, res) {
  const { date_of_birth, blood_group } = req.body ?? {};

  if (blood_group && !GROUPS.includes(blood_group)) {
    return res.status(400).json({ error: 'Invalid blood group' });
  }
  if (date_of_birth && Number.isNaN(Date.parse(date_of_birth))) {
    return res.status(400).json({ error: 'Use date format YYYY-MM-DD' });
  }

  await updateProfile(req.user.id, req.body ?? {});
  res.json(await getProfile(req.user.id));   
}


export async function getPatientProfile(req, res) {
  if (!(await hasAccess(req.user.id, req.params.patientId))) {
    return res.status(403).json({ error: 'No accepted appointment with this patient' });
  }
  res.json(await getProfile(req.params.patientId));
}

export async function getPatientReports(req, res) {
  if (!(await hasAccess(req.user.id, req.params.patientId))) {
    return res.status(403).json({ error: 'No accepted appointment with this patient' });
  }
  res.json(await listReports(req.params.patientId));
}