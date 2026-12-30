import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";

import app from "../../src/app.js";
import { pool } from "../../src/db.js";
import { connectMongo, disconnectMongo } from "../../src/mongo.js";

let server;
let baseUrl;

before(async () => {
  // Verify PostgreSQL connection
  await pool.query("SELECT 1");

  // Connect to MongoDB
  await connectMongo();

  // Start Express on a temporary port
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");

  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }

  await Promise.allSettled([
    pool.end(),
    disconnectMongo(),
  ]);
});

async function apiRequest(path, method = "GET", body = undefined) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body !== undefined
      ? { body: JSON.stringify(body) }
      : {}),
  });

  const text = await response.text();

  return {
    response,
    data: text ? JSON.parse(text) : null,
  };
}

test("SmileCare API integration tests", async (t) => {
  let specialtyId;
  let doctorId;
  let appointmentId;
  let patientId;

  const unique = `${Date.now()}-${process.pid}`;

  try {
    // 1. Health check
    await t.test("PostgreSQL and MongoDB are connected", async () => {
      const { response, data } = await apiRequest("/api/health");

      assert.equal(response.status, 200);
      assert.equal(data.success, true);
      assert.equal(data.data.databases.postgresql, "connected");
      assert.equal(data.data.databases.mongodb, "connected");
    });

    // 2. Create specialty
    await t.test("Create a specialty", async () => {
      const { response, data } = await apiRequest(
        "/api/specialties",
        "POST",
        {
          name: `CI Dentistry ${unique}`,
          description: "Temporary integration test specialty",
        },
      );

      assert.equal(response.status, 201);
      specialtyId = data.data.id;
      assert.ok(specialtyId);
    });

    // 3. Create doctor
    await t.test("Create and retrieve a doctor", async () => {
      const { response, data } = await apiRequest(
        "/api/doctors",
        "POST",
        {
          name: "Dr. CI Test",
          specialty_id: specialtyId,
          email: `ci-doctor-${unique}@example.com`,
          phone: "03001234567",
          available_days: ["Monday", "Tuesday"],
        },
      );

      assert.equal(response.status, 201);

      doctorId = data.data.id;

      const result = await apiRequest(`/api/doctors/${doctorId}`);

      assert.equal(result.response.status, 200);
      assert.equal(result.data.data.name, "Dr. CI Test");
    });

    // 4. Create appointment
    await t.test("Create and retrieve an appointment", async () => {
      const { response, data } = await apiRequest(
        "/api/appointments",
        "POST",
        {
          patient_name: "CI Test Patient",
          doctor_id: doctorId,
          appointment_date: "2030-01-15T10:00:00.000Z",
          status: "confirmed",
          notes: "Temporary integration test",
        },
      );

      assert.equal(response.status, 201);
      appointmentId = data.data.id;

      const result = await apiRequest(
        `/api/appointments/${appointmentId}`,
      );

      assert.equal(result.response.status, 200);
      assert.equal(result.data.data.status, "confirmed");
    });

    // 5. Create patient in MongoDB
    await t.test("Create and retrieve a patient", async () => {
      const { response, data } = await apiRequest(
        "/api/patients",
        "POST",
        {
          name: "CI Test Patient",
          dateOfBirth: "1995-04-20",
          contactNumber: "+92 300 1234567",
          email: `ci-patient-${unique}@example.com`,
          assignedDoctorId: String(doctorId),
          medicalHistory: [
            {
              diagnosis: "Routine dental check",
              treatment: "Regular examination",
            },
          ],
        },
      );

      assert.equal(response.status, 201);
      patientId = data.data._id;

      const result = await apiRequest(
        `/api/patients/${patientId}`,
      );

      assert.equal(result.response.status, 200);
      assert.equal(result.data.data.name, "CI Test Patient");
    });

    // 6. Update patient
    await t.test("Update a patient record", async () => {
      const { response, data } = await apiRequest(
        `/api/patients/${patientId}`,
        "PUT",
        {
          contactNumber: "+92 300 7654321",
        },
      );

      assert.equal(response.status, 200);
      assert.equal(
        data.data.contactNumber,
        "+92 300 7654321",
      );
    });

  } finally {
    // Clean up temporary records
    if (patientId) {
      await apiRequest(`/api/patients/${patientId}`, "DELETE")
        .catch(() => {});
    }

    if (appointmentId) {
      await apiRequest(`/api/appointments/${appointmentId}`, "DELETE")
        .catch(() => {});
    }

    if (doctorId) {
      await apiRequest(`/api/doctors/${doctorId}`, "DELETE")
        .catch(() => {});
    }

    if (specialtyId) {
      await apiRequest(`/api/specialties/${specialtyId}`, "DELETE")
        .catch(() => {});
    }
  }
});