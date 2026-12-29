import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AppointmentList from "../components/AppointmentList";
export default function AppointmentsPage({ appointments, doctors }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const filtered = useMemo(
    () =>
      appointments.filter(
        (a) =>
          (status === "All" || a.status === status) &&
          `${a.patient} ${doctors.find((d) => d.id === a.doctorId)?.name || ""} ${a.id}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [appointments, doctors, status, query],
  );
  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-teal-700">Clinic schedule</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Appointments
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View and track all patient bookings.
          </p>
        </div>
        <Link
          to="/appointments/new"
          className="rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          ＋ New appointment
        </Link>
      </div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search patient, doctor or ID..."
          className="field sm:max-w-sm"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="field sm:max-w-[190px]"
        >
          <option>All</option>
          {["Confirmed", "Checked in", "Pending", "Cancelled"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <span className="self-center text-xs text-slate-400">
          {filtered.length} results
        </span>
      </div>
      <AppointmentList appointments={filtered} doctors={doctors} />
    </div>
  );
}
