import { Router } from "express";
import mongoose from "mongoose";
import Patient from "../models/Patient.js";
import { pool } from "../db.js";
import { HttpError, wrap } from "./shared.js";

const router = Router();

async function ensureDoctorExists(doctorId) {
  if (!/^[1-9]\d*$/.test(String(doctorId)))
    throw new HttpError(
      400,
      "assignedDoctorId must be a positive PostgreSQL doctor ID.",
    );
  const result = await pool.query("SELECT id FROM doctors WHERE id = $1", [
    Number(doctorId),
  ]);
  if (!result.rowCount)
    throw new HttpError(
      422,
      "assignedDoctorId does not match an existing PostgreSQL doctor.",
    );
}

function validateObjectId(id) {
  if (!mongoose.isValidObjectId(id))
    throw new HttpError(400, "Invalid patient ID.");
}

router.get(
  "/",
  wrap(async (req, res) => {
    const patients = await Patient.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: patients });
  }),
);

router.get(
  "/:id",
  wrap(async (req, res) => {
    validateObjectId(req.params.id);
    const patient = await Patient.findById(req.params.id).lean();
    if (!patient) throw new HttpError(404, "Patient not found.");
    res.json({ success: true, data: patient });
  }),
);

router.post(
  "/",
  wrap(async (req, res) => {
    const payload = { ...req.body };
    if (payload.assignedDoctorId !== undefined)
      await ensureDoctorExists(String(payload.assignedDoctorId));
    const patient = await Patient.create(payload);
    res.status(201).json({ success: true, data: patient });
  }),
);

router.put(
  "/:id",
  wrap(async (req, res) => {
    validateObjectId(req.params.id);
    const payload = { ...req.body };
    if (payload.assignedDoctorId !== undefined)
      await ensureDoctorExists(String(payload.assignedDoctorId));
    const patient = await Patient.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
      context: "query",
    });
    if (!patient) throw new HttpError(404, "Patient not found.");
    res.json({ success: true, data: patient });
  }),
);

router.delete(
  "/:id",
  wrap(async (req, res) => {
    validateObjectId(req.params.id);
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) throw new HttpError(404, "Patient not found.");
    res.status(204).end();
  }),
);

export default router;
