import nodemailer from 'nodemailer';
import { getContacts } from '../models/appointment.model.js';

const transport = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : nodemailer.createTransport({ jsonTransport: true });

export async function notify(event, appointmentId) {
  try {
    const a = await getContacts(appointmentId);
    const to = event === 'REQUESTED' ? a.doctor_email : a.patient_email;
    await transport.sendMail({
      from: 'clinic@example.com',
      to,
      subject: `Appointment ${event}`,
      text: `Appointment on ${a.appointment_date} is ${event}.`,
    });
    console.log(`Email (${event}) processed for ${to}`);
  } catch (err) {
    console.error('Email failed:', err.message);   
  }
}