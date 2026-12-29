import { Link } from "react-router-dom";
const tones = {
  violet: "bg-violet-100 text-violet-700",
  blue: "bg-blue-100 text-blue-700",
  rose: "bg-rose-100 text-rose-700",
  amber: "bg-amber-100 text-amber-700",
};
export default function DoctorCard({ doctor }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div
          className={`grid h-12 w-12 place-items-center rounded-2xl text-sm font-bold ${tones[doctor.color] || "bg-slate-100 text-slate-700"}`}
        >
          {doctor.initials}
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${doctor.availability === "Away" ? "bg-slate-100 text-slate-500" : "bg-emerald-50 text-emerald-700"}`}
        >
          <span className="mr-1">●</span>
          {doctor.availability}
        </span>
      </div>
      <h3 className="mt-4 font-semibold text-slate-900">{doctor.name}</h3>
      <p className="mt-1 text-sm text-slate-500">{doctor.specialty}</p>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span>{doctor.experience} experience</span>
        <Link
          className="font-semibold text-teal-700 hover:text-teal-900"
          to={`/doctors/${doctor.id}`}
        >
          View profile →
        </Link>
      </div>
    </article>
  );
}
