import { useState } from "react";
import { useNavigate } from "react-router-dom";
const initial = {
  patient: "",
  patientEmail: "",
  doctorId: "",
  date: "",
  time: "09:00",
  treatment: "Routine check-up",
};
export default function AppointmentForm({ doctors, onCreate }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const update = (e) =>
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  function submit(e) {
    e.preventDefault();
    if (!form.patient.trim() || !form.doctorId || !form.date || !form.time) {
      setError("Please complete all required fields.");
      return;
    }
    onCreate({
      ...form,
      id: `A-${Date.now().toString().slice(-6)}`,
      status: "Pending",
    });
    navigate("/appointments");
  }
  return (
    <form
      onSubmit={submit}
      className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Patient name *
          <input
            name="patient"
            value={form.patient}
            onChange={update}
            placeholder="Enter patient full name"
            className="field mt-2"
          />
        </label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Patient email
          <input
            type="email"
            name="patientEmail"
            value={form.patientEmail}
            onChange={update}
            placeholder="patient@email.com"
            className="field mt-2"
          />
        </label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Assigned doctor *
          <select
            name="doctorId"
            value={form.doctorId}
            onChange={update}
            className="field mt-2"
          >
            <option value="">Select a doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.specialty}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          Appointment date *
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={update}
            className="field mt-2"
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Appointment time *
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={update}
            className="field mt-2"
          />
        </label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Treatment type
          <select
            name="treatment"
            value={form.treatment}
            onChange={update}
            className="field mt-2"
          >
            {[
              "Routine check-up",
              "Dental cleaning",
              "Braces consultation",
              "Root canal treatment",
              "Gum assessment",
              "Tooth extraction",
              "Other",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-600">
          {error}
        </p>
      )}
      <div className="mt-7 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate("/appointments")}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600"
        >
          Cancel
        </button>
        <button className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
          Create appointment
        </button>
      </div>
    </form>
  );
}
