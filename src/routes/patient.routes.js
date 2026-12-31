import { Router } from 'express';
import { getMyProfile, updateMyProfile,getPatientProfile,getPatientReports } from '../controllers/patient.controller.js';
import { authenticate, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/me', authenticate, requireRole('PATIENT'), getMyProfile);
router.patch('/me', authenticate, requireRole('PATIENT'), updateMyProfile);
router.get('/:patientId', authenticate, requireRole('DOCTOR'), getPatientProfile);
router.get('/:patientId/reports', authenticate, requireRole('DOCTOR'), getPatientReports);

export default router;