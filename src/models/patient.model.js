import pool from '../db/index.js';

export async function getProfile(userId) {
  const [rows] = await pool.execute(
    `SELECT u.id, u.name, u.email, p.date_of_birth, p.blood_group, p.allergies
     FROM patients p
     JOIN users u ON u.id = p.user_id   -- combine both tables
     WHERE p.user_id = ?`,
    [userId]
  );
  return rows[0];
}

export async function updateProfile(userId, { date_of_birth, blood_group, allergies }) {
  await pool.execute(
   
    `UPDATE patients SET
       date_of_birth = COALESCE(?, date_of_birth),
       blood_group   = COALESCE(?, blood_group),
       allergies     = COALESCE(?, allergies)
     WHERE user_id = ?`,
    [date_of_birth ?? null, blood_group ?? null, allergies ?? null, userId]
  );
}