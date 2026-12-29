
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

## Polyglot persistence: MongoDB patients

PostgreSQL remains the source of truth for specialties, doctors, and appointments. MongoDB (Mongoose) stores patient profiles and flexible `medicalHistory` entries. The API opens both database connections before listening.

### MongoDB configuration

Set `MONGODB_URI` in `.env` to a local MongoDB server or an Atlas connection string. Database selection defaults to:
- `NODE_ENV=production` -> `MONGODB_PROD_DATABASE` (default `dental_clinic_prod`)
- any other environment -> `MONGODB_TEST_DATABASE` (default `dental_clinic_test`)

`MONGODB_DATABASE`, when set, explicitly overrides the selected database. Do not point production credentials at the test database or commit `.env`.

### Patient API

- `GET /api/patients` — list patients
- `GET /api/patients/:id` — get one patient
- `POST /api/patients` — create patient
- `PUT /api/patients/:id` — update patient
- `DELETE /api/patients/:id` — delete patient

Example request:

```json
{
  "name": "Amina Shah",
  "dateOfBirth": "1991-04-12",
  "contactNumber": "+92 300 1112233",
  "email": "amina.shah@example.com",
  "medicalHistory": [
    { "diagnosis": "Dental caries", "treatment": "Composite filling", "date": "2023-06-10" }
  ],
  "assignedDoctorId": "1"
}
```

`assignedDoctorId` is stored as a string in MongoDB and checked against `doctors.id` in PostgreSQL on create/update. Patient email is normalized to lowercase and unique. Mongoose validation failures return HTTP 400 with field-level details; duplicate email returns 409.

### Run and seed the test database

1. Configure `MONGODB_URI` in `.env`.
2. Keep `NODE_ENV=development` (or `test`) so the test database is selected.
3. Ensure PostgreSQL contains at least one doctor. The seeder reads real doctor IDs and assigns sample patients across those IDs.
4. Run `npm install`.
5. Run `npm run migrate` for PostgreSQL.
6. Run `npm run seed` to upsert 10 sample patients into the selected test MongoDB database.
7. Run `npm start` to connect to both databases and start the API.

The seed script explicitly sets `NODE_ENV=test`; it does not seed the production database. It is idempotent by email.

### Health check

`GET /api/health` verifies PostgreSQL and MongoDB and reports both connection states.
