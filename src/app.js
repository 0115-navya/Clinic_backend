import express ,{json}from 'express';   

const app = express();                

app.use(json());    

import pool from './db/index.js';
import authRoutes from './routes/auth.routes.js';
import patientRoutes from './routes/patient.routes.js';  
import doctorRoutes from './routes/doctor.routes.js';  
import appointmentRoutes from './routes/appointment.routes.js';
import reportRoutes from './routes/report.routes.js'; 

app.use('/api/auth', authRoutes);

app.use('/api/patients', patientRoutes);   
app.use('/api/doctors',doctorRoutes); 
app.use('/api/appointments', appointmentRoutes);

app.use('/api/reports', reportRoutes);

app.use((err, req, res, next) => {   // 4 arguments = error handler
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'Maximum size is 5 MB' });
  if (err.message.startsWith('Only PDF')) return res.status(415).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

app.get('/health', async (req, res) => {
  await pool.query('SELECT 1');   
  res.json({ status: 'ok', database: 'connected' });
});

export {app};                