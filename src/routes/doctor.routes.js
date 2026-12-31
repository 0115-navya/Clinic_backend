import { Router } from 'express';
import { searchDoctors } from '../controllers/doctor.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/', authenticate, searchDoctors);  

export default router;