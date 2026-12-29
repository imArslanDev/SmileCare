import { Router } from "express";
import { pool } from "../db.js";
import { HttpError, wrap, validId, validateDoctor } from "./shared.js";
const router = Router();
const select =
  "d.id,d.name,d.specialty_id,s.name AS specialty,d.email,d.phone,d.available_days,d.created_at,d.updated_at";

router.get(
  "/",
  wrap(async (req, res) => {
    const values = [],
      where = [];
    if (req.query.specialty_id) {
      values.push(req.query.specialty_id);
      where.push(`d.specialty_id=$${values.length}`);
    }
    if (req.query.search) {
      values.push(`%${req.query.search}%`);
      where.push(
        `(d.name ILIKE $${values.length} OR d.email ILIKE $${values.length})`,
      );
    }
    const result = await pool.query(
      `SELECT ${select} FROM doctors d JOIN specialties s ON s.id=d.specialty_id ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY d.name`,
      values,
    );
    res.json({ success: true, data: result.rows });
  }),
);
router.get(
  "/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid doctor id.");
    const r = await pool.query(
      `SELECT ${select} FROM doctors d JOIN specialties s ON s.id=d.specialty_id WHERE d.id=$1`,
      [req.params.id],
    );
    if (!r.rowCount) throw new HttpError(404, "Doctor not found.");
    res.json({ success: true, data: r.rows[0] });
  }),
);
router.post(
  "/",
  wrap(async (req, res) => {
    const errors = validateDoctor(req.body);
    if (errors.length) throw new HttpError(400, "Validation failed.", errors);
    const b = req.body;
    const r = await pool.query(
      "INSERT INTO doctors(name,specialty_id,email,phone,available_days) VALUES($1,$2,$3,$4,$5) RETURNING id",
      [
        b.name.trim(),
        b.specialty_id,
        b.email.toLowerCase().trim(),
        b.phone || null,
        b.available_days || [],
      ],
    );
    const d = await pool.query(
      `SELECT ${select} FROM doctors d JOIN specialties s ON s.id=d.specialty_id WHERE d.id=$1`,
      [r.rows[0].id],
    );
    res.status(201).json({ success: true, data: d.rows[0] });
  }),
);
router.put(
  "/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid doctor id.");
    const errors = validateDoctor(req.body, true);
    if (errors.length) throw new HttpError(400, "Validation failed.", errors);
    const allowed = [
      "name",
      "specialty_id",
      "email",
      "phone",
      "available_days",
    ];
    const entries = Object.entries(req.body).filter(([key]) =>
      allowed.includes(key),
    );
    if (!entries.length)
      throw new HttpError(400, "Provide at least one supported field.");
    const values = entries.map(([key, value]) =>
      key === "name" || key === "email" ? value.trim() : value,
    );
    const sets = entries.map(([key], i) => `${key}=$${i + 1}`);
    values.push(req.params.id);
    const r = await pool.query(
      `UPDATE doctors SET ${sets.join(",")},updated_at=NOW() WHERE id=$${values.length} RETURNING id`,
      values,
    );
    if (!r.rowCount) throw new HttpError(404, "Doctor not found.");
    const d = await pool.query(
      `SELECT ${select} FROM doctors d JOIN specialties s ON s.id=d.specialty_id WHERE d.id=$1`,
      [req.params.id],
    );
    res.json({ success: true, data: d.rows[0] });
  }),
);
router.delete(
  "/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid doctor id.");
    const r = await pool.query("DELETE FROM doctors WHERE id=$1", [
      req.params.id,
    ]);
    if (!r.rowCount) throw new HttpError(404, "Doctor not found.");
    res.status(204).end();
  }),
);
export default router;
