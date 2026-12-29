import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Overview", icon: "▦", end: true },
  { to: "/doctors", label: "Doctors", icon: "♙" },
  { to: "/appointments", label: "Appointments", icon: "▤" },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-5 py-7 md:flex md:flex-col">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-600 text-xl font-bold text-white">
          ✚
        </div>
        <div>
          <p className="font-bold tracking-tight text-slate-900">SmileCare</p>
          <p className="text-xs text-slate-500">Clinic management</p>
        </div>
      </div>
      <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[.16em] text-slate-400">
        Workspace
      </p>
      <nav className="space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${isActive ? "bg-teal-50 text-teal-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`
            }
          >
            <span className="w-5 text-center text-lg">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto rounded-2xl bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-800">Need a hand?</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Clinic support is here to help your team.
        </p>
        <a
          className="mt-3 inline-block text-xs font-semibold text-teal-700"
          href="mailto:support@smilecare.test"
        >
          Contact support ↗
        </a>
      </div>
    </aside>
  );
}
