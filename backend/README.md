
# Dental Clinic Management API

Node.js 20+, Express, PostgreSQL and ES modules.

## Start
```bash
cd backend
npm install
cp .env.example .env
# Set DATABASE_URL to your PostgreSQL database.
npm run migrate
npm start
```
`npm start` verifies the PostgreSQL connection before listening on port 4000. Apply migrations before starting for the first time.

## Routes
- `GET /api/health`
- Doctors: `GET/POST /api/doctors`, `GET/PUT/DELETE /api/doctors/:id`; list supports `specialty_id` and `search`.
- Appointments: `GET/POST /api/appointments`, `GET/PUT/DELETE /api/appointments/:id`; list supports `doctor_id`, `status`, `from`, `to`.
- Specialties: `GET/POST /api/specialties`, `PUT/DELETE /api/specialties/:id`.

All successful reads/writes return `{success:true,data}`. Creates return 201; deletes return 204. Errors use `{success:false,error:{message,details?}}`. Foreign keys use RESTRICT to protect referenced records. Queries are parameterized using `pg` placeholders (`$1`, `$2`, etc.) and value arrays; request values are never concatenated into SQL. Doctor and appointment endpoints are organized in `src/routes/doctors.js` and `src/routes/appointments.js`, with shared validation/error helpers in `src/routes/shared.js`.

Appointment statuses: `pending`, `confirmed`, `checked_in`, `completed`, `cancelled`. `available_days` accepts weekday-name arrays.

This starter does not include authentication or authorization. Add those, rate limiting, audit controls, backups and HTTPS before production use with patient data.
