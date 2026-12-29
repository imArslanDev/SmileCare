import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { doctors as seedDoctors, initialAppointments } from "./data/mockData";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import DoctorsPage from "./pages/DoctorsPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import AppointmentForm from "./components/AppointmentForm";

function AppRoutes() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const createAppointment = (appointment) =>
    setAppointments((current) => [appointment, ...current]);
  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard doctors={seedDoctors} appointments={appointments} />
          }
        />
        <Route
          path="/dashboard"
          element={
            <Dashboard doctors={seedDoctors} appointments={appointments} />
          }
        />
        <Route
          path="/doctors/*"
          element={<DoctorsPage doctors={seedDoctors} />}
        />
        <Route
          path="/appointments"
          element={
            <AppointmentsPage
              doctors={seedDoctors}
              appointments={appointments}
            />
          }
        />
        <Route
          path="/appointments/new"
          element={
            <>
              <div className="mb-7">
                <p className="text-sm font-medium text-teal-700">
                  Patient scheduling
                </p>
                <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                  New appointment
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  Add a patient booking to the clinic schedule.
                </p>
              </div>
              <AppointmentForm
                doctors={seedDoctors}
                onCreate={createAppointment}
              />
            </>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
