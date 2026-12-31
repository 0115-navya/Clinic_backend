import { Router } from 'express';
import { uploadReport, getMyReports,removeReport,downloadReport } from '../controllers/report.controller.js';
import { authenticate, requireRole } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = Router();
router.post('/', authenticate, requireRole('PATIENT'), upload.single('file'), uploadReport);
router.get('/', authenticate, requireRole('PATIENT'), getMyReports);
router.get('/:id/download', authenticate, downloadReport);
router.delete('/:id', authenticate, requireRole('PATIENT'), removeReport);

export default router;