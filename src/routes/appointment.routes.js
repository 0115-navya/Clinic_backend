import { Router } from 'express';
import { requestAppointment, getAppointments ,updateStatus,getNotes,addNote} from '../controllers/appointment.controller.js';
import { authenticate, requireRole } from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/', authenticate, requireRole('PATIENT'), requestAppointment);
router.get('/', authenticate, getAppointments);
router.patch('/:id/status', authenticate, requireRole('DOCTOR'), updateStatus);
router.post('/:id/notes', authenticate, requireRole('DOCTOR'), addNote);
router.get('/:id/notes', authenticate, getNotes);

export default router;