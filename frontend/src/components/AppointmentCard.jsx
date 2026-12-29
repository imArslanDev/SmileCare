const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-700",
  "Checked in": "bg-blue-50 text-blue-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-rose-50 text-rose-700",
};
export default function AppointmentCard({ appointment, doctor }) {
  return (
    <tr className="border-b border-slate-100 last:border-0">
      <td className="whitespace-nowrap px-5 py-4">
        <p className="font-semibold text-slate-800">{appointment.patient}</p>
        <p className="mt-0.5 text-xs text-slate-400">
          {appointment.patientEmail}
        </p>
      </td>
      <td className="px-5 py-4 text-sm text-slate-600">
        {doctor?.name || "Unassigned"}
      </td>
      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
        {appointment.date}
        <span className="ml-2 text-slate-400">{appointment.time}</span>
      </td>
      <td className="px-5 py-4">
        <span
          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[appointment.status] || "bg-slate-100 text-slate-600"}`}
        >
          {appointment.status}
        </span>
      </td>
    </tr>
  );
}
