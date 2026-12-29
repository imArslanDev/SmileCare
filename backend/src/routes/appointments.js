import { Router } from "express";
import { pool } from "../db.js";
import { HttpError, wrap, validId, validateAppt } from "./shared.js";
const router = Router();
const select =
  "a.id,a.patient_name,a.doctor_id,a.appointment_date,a.status,a.notes,a.created_at,a.updated_at,d.name AS doctor_name,s.name AS specialty";
const joins =
  "FROM appointments a JOIN doctors d ON d.id=a.doctor_id JOIN specialties s ON s.id=d.specialty_id";
router.get(
  "/",
  wrap(async (req, res) => {
    const values = [],
      where = [];
    for (const [key, column] of [
      ["doctor_id", "a.doctor_id"],
      ["status", "a.status"],
      ["from", "a.appointment_date"],
      ["to", "a.appointment_date"],
    ])
      if (req.query[key]) {
        values.push(req.query[key]);
        where.push(
          `${column}${key === "from" ? ">=" : key === "to" ? "<=" : "="}$${values.length}`,
        );
      }
    const r = await pool.query(
      `SELECT ${select} ${joins} ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY a.appointment_date`,
      values,
    );
    res.json({ success: true, data: r.rows });
  }),
);
router.get(
  "/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid appointment id.");
    const r = await pool.query(`SELECT ${select} ${joins} WHERE a.id=$1`, [
      req.params.id,
    ]);
    if (!r.rowCount) throw new HttpError(404, "Appointment not found.");
    res.json({ success: true, data: r.rows[0] });
  }),
);
router.post(
  "/",
  wrap(async (req, res) => {
    const errors = validateAppt(req.body);
    if (errors.length) throw new HttpError(400, "Validation failed.", errors);
    const b = req.body;
    const d = await pool.query("SELECT id FROM doctors WHERE id=$1", [
      b.doctor_id,
    ]);
    if (!d.rowCount)
      throw new HttpError(
        400,
        "doctor_id does not reference an existing doctor.",
      );
    const r = await pool.query(
      "INSERT INTO appointments(patient_name,doctor_id,appointment_date,status,notes) VALUES($1,$2,$3,$4,$5) RETURNING id",
      [
        b.patient_name.trim(),
        b.doctor_id,
        b.appointment_date,
        b.status || "pending",
        b.notes || null,
      ],
    );
    const a = await pool.query(`SELECT ${select} ${joins} WHERE a.id=$1`, [
      r.rows[0].id,
    ]);
    res.status(201).json({ success: true, data: a.rows[0] });
  }),
);
router.put(
  "/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid appointment id.");
    const errors = validateAppt(req.body, true);
    if (errors.length) throw new HttpError(400, "Validation failed.", errors);
    const allowed = [
      "patient_name",
      "doctor_id",
      "appointment_date",
      "status",
      "notes",
    ];
    const entries = Object.entries(req.body).filter(([key]) =>
      allowed.includes(key),
    );
    if (!entries.length)
      throw new HttpError(400, "Provide at least one supported field.");
    if (req.body.doctor_id) {
      const d = await pool.query("SELECT id FROM doctors WHERE id=$1", [
        req.body.doctor_id,
      ]);
      if (!d.rowCount)
        throw new HttpError(
          400,
          "doctor_id does not reference an existing doctor.",
        );
    }
    const values = entries.map(([key, value]) =>
      key === "patient_name" ? value.trim() : value,
    );
    const sets = entries.map(([key], i) => `${key}=$${i + 1}`);
    values.push(req.params.id);
    const r = await pool.query(
      `UPDATE appointments SET ${sets.join(",")},updated_at=NOW() WHERE id=$${values.length} RETURNING id`,
      values,
    );
    if (!r.rowCount) throw new HttpError(404, "Appointment not found.");
    const a = await pool.query(`SELECT ${select} ${joins} WHERE a.id=$1`, [
      req.params.id,
    ]);
    res.json({ success: true, data: a.rows[0] });
  }),
);
router.delete(
  "/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid appointment id.");
    const r = await pool.query("DELETE FROM appointments WHERE id=$1", [
      req.params.id,
    ]);
    if (!r.rowCount) throw new HttpError(404, "Appointment not found.");
    res.status(204).end();
  }),
);
export default router;
