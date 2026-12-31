import path from 'path';
import { unlink } from 'fs/promises';
import { createReport, listReports, findReport, deleteReport } from '../models/report.model.js';
import { hasAccess } from '../models/appointment.model.js';

export async function uploadReport(req, res) {
  const title = req.body?.title?.trim();
  if (!req.file) return res.status(400).json({ error: 'File is required' });
  if (!title) {
    await unlink(req.file.path);
    return res.status(400).json({ error: 'Title is required' });
  }
  const id = await createReport(req.user.id, title, req.file.filename);
  res.status(201).json({ id, title });
}

export async function getMyReports(req, res) {
  res.json(await listReports(req.user.id));
}

export async function downloadReport(req, res) {
  const report = await findReport(req.params.id);
  if (!report) return res.status(404).json({ error: 'Report not found' });

  const allowed = req.user.role === 'PATIENT'
    ? report.patient_id === req.user.id
    : await hasAccess(req.user.id, report.patient_id);
  if (!allowed) return res.status(403).json({ error: 'Not allowed' });

  res.download(path.resolve('uploads', report.file_name));
}

export async function removeReport(req, res) {
  const report = await findReport(req.params.id);
  if (!report || report.patient_id !== req.user.id) {
    return res.status(404).json({ error: 'Report not found' });
  }
  await deleteReport(report.id);
  await unlink(path.resolve('uploads', report.file_name)).catch(console.error);
  res.json({ message: 'Report deleted' });
}