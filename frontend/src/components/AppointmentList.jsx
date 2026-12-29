import AppointmentCard from "./AppointmentCard";
export default function AppointmentList({ appointments, doctors }) {
  if (!appointments.length)
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        No appointments match your search.
      </div>
    );
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left">
          <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-5 py-3">Patient</th>
              <th className="px-5 py-3">Doctor</th>
              <th className="px-5 py-3">Date & time</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <AppointmentCard
                key={a.id}
                appointment={a}
                doctor={doctors.find((d) => d.id === a.doctorId)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
