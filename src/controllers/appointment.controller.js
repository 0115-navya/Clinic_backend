import { createAppointment, listAppointments ,decideAppointment,findAppointment,createNote,completeAppointment,listNotes} from '../models/appointment.model.js';
import{notify} from '../utils/mailer.js';

export async function requestAppointment(req, res) {
  const { doctor_id, appointment_date, reason } = req.body ?? {};

  if (!doctor_id || !reason || !(new Date(appointment_date) > new Date())) {
    return res.status(400).json({ error: 'doctor_id, reason and a future appointment_date are required' });
  }
  try {
    const id = await createAppointment(req.user.id, doctor_id, appointment_date, reason);
    res.status(201).json({ id, status: 'REQUESTED' });
    notify('REQUESTED', id);             
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {  
      return res.status(404).json({ error: 'Doctor not found' });
    }
    throw err;
  }
}

export async function getAppointments(req, res) {
  res.json(await listAppointments(req.user));
}

export async function updateStatus(req, res) {
  const { status } = req.body ?? {};
  const { id } = req.params;
  if (!['ACCEPTED', 'REJECTED', 'COMPLETED'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  const changed = status === 'COMPLETED'
    ? await completeAppointment(id, req.user.id)
    : await decideAppointment(id, req.user.id, status);
  if (!changed) {
    return res.status(409).json({ error: 'Not allowed for this appointment (completing needs a note)' });
  }

  res.json({ id: Number(id), status });
  if (status !== 'COMPLETED') notify(status, id);   // no email for completion
}

export async function addNote(req, res) {
  const appt = await findAppointment(req.params.id);
  if (!appt || appt.doctor_id !== req.user.id || !['ACCEPTED', 'COMPLETED'].includes(appt.status)) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  const note = req.body?.note?.trim();
  if (!note) return res.status(400).json({ error: 'Note is required' });

  await createNote(appt.id, note);
  res.status(201).json({ message: 'Note added' });
}

export async function getNotes(req, res) {
  const appt = await findAppointment(req.params.id);
  const allowed = appt && (req.user.role === 'PATIENT'
    ? appt.patient_id === req.user.id
    : appt.doctor_id === req.user.id && ['ACCEPTED', 'COMPLETED'].includes(appt.status));
  if (!allowed) return res.status(403).json({ error: 'Not allowed' });

  res.json(await listNotes(appt.id));
}
