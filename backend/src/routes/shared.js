export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}
export const wrap = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
export const validId = (req) =>
  /^\d+$/.test(req.params.id) && Number(req.params.id) > 0;
export const bad = (field, message) => ({ field, message });
export function validateDoctor(b, partial = false) {
  const e = [];
  if (!partial && (!b.name || typeof b.name !== "string" || !b.name.trim()))
    e.push(bad("name", "Name is required."));
  if (
    !partial &&
    (!Number.isInteger(Number(b.specialty_id)) || Number(b.specialty_id) < 1)
  )
    e.push(bad("specialty_id", "A positive specialty_id is required."));
  if (
    !partial &&
    (!b.email ||
      typeof b.email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email))
  )
    e.push(bad("email", "A valid email is required."));
  if (b.name !== undefined && (typeof b.name !== "string" || !b.name.trim()))
    e.push(bad("name", "Must be a non-empty string."));
  if (
    b.specialty_id !== undefined &&
    (!Number.isInteger(Number(b.specialty_id)) || Number(b.specialty_id) < 1)
  )
    e.push(bad("specialty_id", "Must be a positive integer."));
  if (
    b.email !== undefined &&
    (typeof b.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email))
  )
    e.push(bad("email", "Must be a valid email."));
  if (
    b.available_days !== undefined &&
    (!Array.isArray(b.available_days) ||
      b.available_days.some(
        (x) =>
          ![
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ].includes(x),
      ))
  )
    e.push(bad("available_days", "Use an array of weekday names."));
  return e;
}
export function validateAppt(b, partial = false) {
  const e = [];
  if (
    !partial &&
    (!b.patient_name ||
      typeof b.patient_name !== "string" ||
      !b.patient_name.trim())
  )
    e.push(bad("patient_name", "Patient name is required."));
  if (
    !partial &&
    (!Number.isInteger(Number(b.doctor_id)) || Number(b.doctor_id) < 1)
  )
    e.push(bad("doctor_id", "A positive doctor_id is required."));
  if (
    !partial &&
    (!b.appointment_date || Number.isNaN(Date.parse(b.appointment_date)))
  )
    e.push(bad("appointment_date", "A valid appointment_date is required."));
  if (
    b.patient_name !== undefined &&
    (typeof b.patient_name !== "string" || !b.patient_name.trim())
  )
    e.push(bad("patient_name", "Must be a non-empty string."));
  if (
    b.doctor_id !== undefined &&
    (!Number.isInteger(Number(b.doctor_id)) || Number(b.doctor_id) < 1)
  )
    e.push(bad("doctor_id", "Must be a positive integer."));
  if (
    b.appointment_date !== undefined &&
    Number.isNaN(Date.parse(b.appointment_date))
  )
    e.push(bad("appointment_date", "Must be a valid date."));
  if (
    b.status !== undefined &&
    !["pending", "confirmed", "checked_in", "completed", "cancelled"].includes(
      b.status,
    )
  )
    e.push(bad("status", "Invalid appointment status."));
  return e;
}
