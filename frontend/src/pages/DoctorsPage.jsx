import DoctorList from "../components/DoctorList";
import DoctorDetail from "../components/DoctorDetail";
import { Routes, Route } from "react-router-dom";
export default function DoctorsPage({ doctors }) {
  return (
    <Routes>
      <Route
        index
        element={
          <>
            <div className="mb-7">
              <p className="text-sm font-medium text-teal-700">
                Your clinical team
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                Doctors
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Manage registered practitioners and their availability.
              </p>
            </div>
            <DoctorList doctors={doctors} />
          </>
        }
      />
      <Route path=":doctorId" element={<DoctorDetail doctors={doctors} />} />
    </Routes>
  );
}
