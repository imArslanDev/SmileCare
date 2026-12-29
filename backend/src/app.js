import express from "express";
import cors from "cors";
import helmet from "helmet";
import { pool } from "./db.js";
import { config } from "./config.js";
import doctorsRouter from "./routes/doctors.js";
import appointmentsRouter from "./routes/appointments.js";
import { HttpError, wrap, validId } from "./routes/shared.js";

const app = express();
app.use(helmet());
app.use(
  cors({
    origin:
      config.origin === "*"
        ? "*"
        : config.origin.split(",").map((x) => x.trim()),
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use((req, res, next) => {
  const started = Date.now();
  res.on("finish", () =>
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - started}ms`,
    ),
  );
  next();
});
app.get(
  "/api/health",
  wrap(async (req, res) => {
    await pool.query("SELECT 1");
    res.json({ success: true, data: { status: "ok", database: "connected" } });
  }),
);
app.use("/api/doctors", doctorsRouter);
app.use("/api/appointments", appointmentsRouter);

// Specialty endpoints remain here because they are a small supporting resource.
app.get(
  "/api/specialties",
  wrap(async (req, res) => {
    const r = await pool.query("SELECT * FROM specialties ORDER BY name");
    res.json({ success: true, data: r.rows });
  }),
);
app.post(
  "/api/specialties",
  wrap(async (req, res) => {
    if (
      !req.body.name ||
      typeof req.body.name !== "string" ||
      !req.body.name.trim()
    )
      throw new HttpError(400, "name is required.");
    const r = await pool.query(
      "INSERT INTO specialties(name,description) VALUES($1,$2) RETURNING *",
      [req.body.name.trim(), req.body.description || null],
    );
    res.status(201).json({ success: true, data: r.rows[0] });
  }),
);
app.put(
  "/api/specialties/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid specialty id.");
    const entries = Object.entries(req.body).filter(([key]) =>
      ["name", "description"].includes(key),
    );
    if (!entries.length)
      throw new HttpError(400, "Provide name or description.");
    const values = entries.map(([, value]) => value);
    const sets = entries.map(([key], i) => `${key}=$${i + 1}`);
    values.push(req.params.id);
    const r = await pool.query(
      `UPDATE specialties SET ${sets.join(",")},updated_at=NOW() WHERE id=$${values.length} RETURNING *`,
      values,
    );
    if (!r.rowCount) throw new HttpError(404, "Specialty not found.");
    res.json({ success: true, data: r.rows[0] });
  }),
);
app.delete(
  "/api/specialties/:id",
  wrap(async (req, res) => {
    if (!validId(req)) throw new HttpError(400, "Invalid specialty id.");
    const r = await pool.query("DELETE FROM specialties WHERE id=$1", [
      req.params.id,
    ]);
    if (!r.rowCount) throw new HttpError(404, "Specialty not found.");
    res.status(204).end();
  }),
);
app.use((req, res, next) =>
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`)),
);
app.use((err, req, res, next) => {
  let status = err.status || 500,
    message = err.message || "Internal server error";
  if (err.code === "23505") {
    status = 409;
    message = "Unique value already exists.";
  }
  if (err.code === "23503") {
    status = 409;
    message = "Record is referenced and cannot be deleted or changed.";
  }
  if (err.code === "22P02" || err.code === "22007") {
    status = 400;
    message = "Invalid identifier or date.";
  }
  if (status >= 500) console.error(err);
  res
    .status(status)
    .json({
      success: false,
      error: { message, ...(err.details ? { details: err.details } : {}) },
    });
});
export default app;
