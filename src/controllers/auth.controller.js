import bcrypt from 'bcryptjs';
import { createUser ,findUserByEmail} from '../models/user.model.js';
import jwt from 'jsonwebtoken';

export async function register(req, res) {
  const { name, email, password, role, specialization } = req.body ?? {};

  if (!name || !email || !password || password.length < 8) {
    return res.status(400).json({ error: 'Name, email and password (8+ characters) are required' });
  }
  if (!['PATIENT', 'DOCTOR'].includes(role)) {
    return res.status(400).json({ error: 'Role must be PATIENT or DOCTOR' });
  }
  if (role === 'DOCTOR' && !specialization) {
    return res.status(400).json({ error: 'Specialization is required' });
  }

  const passwordHash = await bcrypt.hash(password, 10);   // scramble, one-way
  try {
    const id = await createUser({ name, email, passwordHash, role, specialization });
    res.status(201).json({ id, name, email, role });    
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {                   
      return res.status(409).json({ error: 'Email already registered' });
    }
    throw err;                                            
  }
}


export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = await findUserByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },   
    process.env.JWT_SECRET,            
    { expiresIn: '1d' }                 
  );
  res.json({ token });
}
