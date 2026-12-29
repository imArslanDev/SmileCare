import { Link } from "react-router-dom";
import AppointmentList from "../components/AppointmentList";
import DoctorList from "../components/DoctorList";
export default function Dashboard({ doctors, appointments }) {
  const today = new Date().toISOString().slice(0, 10);
  const todays = appointments.filter((a) => a.date === today);
  const available = doctors.filter((d) => d.availability !== "Away").length;
  const stats = [
    {
      label: "Appointments today",
      value: todays.length,
      detail: "Scheduled for today",
      icon: "▤",
    },
    {
      label: "Registered doctors",
      value: doctors.length,
      detail: "Across all specialties",
      icon: "♙",
    },
    {
      label: "Doctors available",
      value: available,
      detail: "Ready to see patients",
      icon: "✚",
    },
  ];
  return (
    <div className="space-y-9">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-teal-700">
            Tuesday, December 29, 2026
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Good morning, Admin
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Here’s what’s happening at your clinic today.
          </p>
        </div>
        <Link
          to="/appointments/new"
          className="rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
        >
          ＋ Book appointment
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{s.label}</p>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-lg text-teal-700">
                {s.icon}
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-slate-900">{s.value}</p>
            <p className="mt-1 text-xs text-slate-400">{s.detail}</p>
          </div>
        ))}
      </div>
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Today’s appointments
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your clinic schedule at a glance.
            </p>
          </div>
          <Link
            to="/appointments"
            className="text-sm font-semibold text-teal-700"
          >
            View all →
          </Link>
        </div>
        <AppointmentList appointments={todays} doctors={doctors} />
      </section>
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Doctor availability
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Meet your clinical team.
            </p>
          </div>
          <Link to="/doctors" className="text-sm font-semibold text-teal-700">
            All doctors →
          </Link>
        </div>
        <DoctorList doctors={doctors} />
      </section>
    </div>
  );
}
