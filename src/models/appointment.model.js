import pool from '../db/index.js';

export async function createAppointment(patientId, doctorId, date, reason) {
  const [result] = await pool.execute(      
    'INSERT INTO appointments (patient_id, doctor_id, appointment_date, reason) VALUES (?, ?, ?, ?)',
    [patientId, doctorId, date, reason]
  );
  return result.insertId;
}

export async function listAppointments(user) {
  const column = user.role === 'DOCTOR' ? 'doctor_id' : 'patient_id';
  const [rows] = await pool.execute(
    `SELECT * FROM appointments WHERE ${column} = ?`, 
    [user.id]
  );
  return rows;
}

export async function decideAppointment(id, doctorId, status) {
  const [result] = await pool.execute(
    `UPDATE appointments SET status = ?
     WHERE id = ? AND doctor_id = ? AND status = 'REQUESTED'`,
    [status, id, doctorId]
  );
  return result.affectedRows;    
}

export async function getContacts(id) {
  const [rows] = await pool.execute(
    `SELECT a.appointment_date, p.email AS patient_email, d.email AS doctor_email
     FROM appointments a
     JOIN users p ON p.id = a.patient_id   -- users joined twice:
     JOIN users d ON d.id = a.doctor_id    -- once per person
     WHERE a.id = ?`,
    [id]
  );
  return rows[0];
}
export async function hasAccess(doctorId, patientId) {
  const [rows] = await pool.execute(
    `SELECT id FROM appointments
     WHERE doctor_id = ? AND patient_id = ? AND status IN ('ACCEPTED','COMPLETED')`,
    [doctorId, patientId]
  );
  return rows.length > 0;   
}

export async function findAppointment(id) {
  const [rows] = await pool.execute('SELECT * FROM appointments WHERE id = ?', [id]);
  return rows[0];
}

export async function createNote(appointmentId, note) {
  await pool.execute('INSERT INTO doctor_notes (appointment_id, note) VALUES (?, ?)', [appointmentId, note]);
}

export async function listNotes(appointmentId) {
  const [rows] = await pool.execute('SELECT id, note FROM doctor_notes WHERE appointment_id = ?', [appointmentId]);
  return rows;
}

export async function completeAppointment(id, doctorId) {
  const [result] = await pool.execute(
    `UPDATE appointments SET status = 'COMPLETED'
     WHERE id = ? AND doctor_id = ? AND status = 'ACCEPTED'
     AND EXISTS (SELECT 1 FROM doctor_notes WHERE appointment_id = ?)`,
    [id, doctorId, id]
  );
  return result.affectedRows;
}