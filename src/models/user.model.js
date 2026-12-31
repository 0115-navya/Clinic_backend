import pool from '../db/index.js';

export async function createUser({ name, email, passwordHash, role, specialization }) {
  const conn = await pool.getConnection();   
  try {
    await conn.beginTransaction();           
    const [result] = await conn.execute(    
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name, email, passwordHash, role]
    );
    const id = result.insertId;              

    if (role === 'DOCTOR') {
      await conn.execute('INSERT INTO doctors (user_id, specialization) VALUES (?, ?)', [id, specialization]);
    } else {
      await conn.execute('INSERT INTO patients (user_id) VALUES (?)', [id]);
    }
    await conn.commit();                     
    return id;
  } catch (err) {
    await conn.rollback();                 
    throw err;
  } finally {
    conn.release();                         
  }
}
export async function findUserByEmail(email) {
  const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];                       
}