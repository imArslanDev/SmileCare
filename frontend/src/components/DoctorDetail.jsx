import { Link, useParams } from "react-router-dom";
export default function DoctorDetail({ doctors }) {
  const { doctorId } = useParams();
  const doctor = doctors.find((item) => item.id === doctorId);
  if (!doctor)
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <p className="font-semibold">Doctor not found</p>
        <Link className="mt-3 inline-block text-sm text-teal-700" to="/doctors">
          ← Back to doctors
        </Link>
      </div>
    );
  return (
    <section className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <Link to="/doctors" className="text-sm font-medium text-teal-700">
        ← All doctors
      </Link>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-teal-100 text-xl font-bold text-teal-800">
          {doctor.initials}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{doctor.name}</h2>
          <p className="mt-1 text-slate-500">{doctor.specialty}</p>
        </div>
      </div>
      <p className="mt-7 leading-7 text-slate-600">{doctor.bio}</p>
      <div className="mt-7 grid gap-4 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
        <p>
          <span className="block text-xs text-slate-400">Experience</span>
          <strong className="mt-1 block">{doctor.experience}</strong>
        </p>
        <p>
          <span className="block text-xs text-slate-400">Availability</span>
          <strong className="mt-1 block">{doctor.availability}</strong>
        </p>
        <p>
          <span className="block text-xs text-slate-400">Email</span>
          <strong className="mt-1 block">{doctor.email}</strong>
        </p>
        <p>
          <span className="block text-xs text-slate-400">Phone</span>
          <strong className="mt-1 block">{doctor.phone}</strong>
        </p>
      </div>
      <h3 className="mt-8 font-semibold">Weekly schedule</h3>
      <ul className="mt-3 space-y-2">
        {doctor.schedule.map((slot) => (
          <li
            key={slot}
            className="rounded-lg border border-slate-100 px-4 py-3 text-sm text-slate-600"
          >
            {slot}
          </li>
        ))}
      </ul>
    </section>
  );
}
