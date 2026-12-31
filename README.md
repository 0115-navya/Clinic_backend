# Clinic Management API

Backend where patients manage a health profile, request appointments and upload medical reports, and doctors handle those requests.

**Stack:** Node.js 20+, Express, MySQL, Multer, JWT, bcryptjs, Nodemailer

## Setup
1. Install dependencies: `npm install`
2. Create the database: open the MySQL command line client and paste the contents of `src/db/schema.sql`
3. Copy `.env.example` to `.env`, then set `DB_PASSWORD` and `JWT_SECRET`
4. Start the server: `npm run dev`
5. Check `http://localhost:3000/health`

If `SMTP_HOST` is empty, emails are not delivered. The server only logs that each one was processed.

## API documentation
- `swagger.yaml`: open it in https://editor.swagger.io
- `clinic.postman_collection.json`: import into Postman and run the requests in order

## Rules
- Status flow: REQUESTED to ACCEPTED or REJECTED, then ACCEPTED to COMPLETED
- Only the assigned doctor changes the status, and completing needs a doctor note
- A doctor sees a patient's profile and reports only with an accepted or completed appointment
- Reports: PDF, JPG, JPEG or PNG, up to 5 MB, with a title
- A failed email never undoes a status change

## Structure
`src/routes` (URLs), `src/controllers` (logic), `src/models` (SQL), `src/middlewares` (auth, upload), `src/utils` (email), `src/db` (connection)
