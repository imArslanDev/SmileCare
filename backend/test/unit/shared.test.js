import test from "node:test";
import assert from "node:assert/strict";

import {
  validateDoctor,
  validateAppt,
  validId,
} from "../../src/routes/shared.js";

// Doctor validation tests

test("should accept a valid doctor", () => {
  const doctor = {
    name: "Dr. Ahmed Khan",
    specialty_id: 1,
    email: "ahmed@example.com",
    phone: "03001234567",
    available_days: ["Monday", "Tuesday"],
  };

  assert.deepEqual(validateDoctor(doctor), []);
});

test("should reject invalid doctor data", () => {
  const doctor = {
    name: "",
    specialty_id: 0,
    email: "invalid-email",
  };

  const errors = validateDoctor(doctor);

  assert.ok(errors.length >= 3);
});

test("should reject invalid available days", () => {
  const doctor = {
    name: "Dr. Ahmed",
    specialty_id: 1,
    email: "ahmed@example.com",
    available_days: ["Funday"],
  };

  const errors = validateDoctor(doctor);

  assert.ok(errors.some(
    (error) => error.field === "available_days"
  ));
});

// Appointment validation tests

test("should accept a valid appointment", () => {
  const appointment = {
    patient_name: "Ali Khan",
    doctor_id: 1,
    appointment_date: "2026-12-30T10:00:00.000Z",
    status: "confirmed",
  };

  assert.deepEqual(validateAppt(appointment), []);
});

test("should reject invalid appointment data", () => {
  const appointment = {
    patient_name: "",
    doctor_id: 0,
    appointment_date: "invalid-date",
  };

  const errors = validateAppt(appointment);

  assert.ok(errors.length >= 3);
});

// ID validation tests

test("should accept a valid numeric ID", () => {
  assert.equal(
    validId({ params: { id: "10" } }),
    true
  );
});

test("should reject an invalid ID", () => {
  assert.equal(
    validId({ params: { id: "abc" } }),
    false
  );
});