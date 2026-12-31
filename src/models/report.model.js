import pool from '../db/index.js';

export async function createReport(patientId, title, fileName) {
  const [result] = await pool.execute(
    'INSERT INTO medical_reports (patient_id, title, file_name) VALUES (?, ?, ?)',
    [patientId, title, fileName]
  );
  return result.insertId;
}

export async function listReports(patientId) {
  const [rows] = await pool.execute('SELECT id, title FROM medical_reports WHERE patient_id = ?', [patientId]);
  return rows;
}
export async function findReport(id) {
  const [rows] = await pool.execute('SELECT * FROM medical_reports WHERE id = ?', [id]);
  return rows[0];
}

export async function deleteReport(id) {
  await pool.execute('DELETE FROM medical_reports WHERE id = ?', [id]);
}