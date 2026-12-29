import mongoose from "mongoose";

const medicalHistorySchema = new mongoose.Schema(
  {
    diagnosis: { type: String, required: true, trim: true, maxlength: 200 },
    treatment: { type: String, trim: true, maxlength: 500, default: "" },
    date: { type: Date },
  },
  { _id: true },
);

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Patient name is required."],
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    dateOfBirth: { type: Date, required: [true, "Date of birth is required."] },
    contactNumber: {
      type: String,
      required: [true, "Contact number is required."],
      trim: true,
      minlength: 7,
      maxlength: 30,
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address.",
      ],
    },
    medicalHistory: { type: [medicalHistorySchema], default: [] },
    assignedDoctorId: {
      type: String,
      required: [true, "Assigned doctor ID is required."],
      trim: true,
      match: [
        /^[1-9]\d*$/,
        "Assigned doctor ID must be a positive PostgreSQL doctor ID.",
      ],
    },
  },
  { timestamps: true, versionKey: false },
);

const Patient =
  mongoose.models.Patient || mongoose.model("Patient", patientSchema);
export default Patient;
