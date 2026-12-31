import pool from '../db/index.js';

export async function findDoctors(specialization = '') {
  const [rows] = await pool.execute(
    `SELECT u.id, u.name, d.specialization
     FROM doctors d
     JOIN users u ON u.id = d.user_id
     WHERE d.specialization LIKE ?`,   
    [`%${specialization}%`]             
  );
  return rows;
}