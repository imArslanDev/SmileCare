import { Link, NavLink } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-800 md:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur md:px-9">
          <div>
            <p className="text-xs text-slate-400">SmileCare Dental</p>
            <p className="text-sm font-semibold text-slate-700">
              Clinic workspace
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/appointments/new"
              className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
            >
              + New appointment
            </Link>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">
              AM
            </div>
          </div>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 md:hidden">
          {[
            { to: "/", label: "Overview" },
            { to: "/doctors", label: "Doctors" },
            { to: "/appointments", label: "Appointments" },
          ].map((x) => (
            <NavLink
              key={x.to}
              to={x.to}
              end={x.to === "/"}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 text-sm ${isActive ? "bg-teal-50 font-semibold text-teal-700" : "text-slate-500"}`
              }
            >
              {x.label}
            </NavLink>
          ))}
        </nav>
        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-9 lg:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
