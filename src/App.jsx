import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AppointmentDetail from './pages/AppointmentDetail';
import ScheduleAppointment from './pages/ScheduleAppointment';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 ml-64 pt-16">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/appointments/:id" element={<AppointmentDetail />} />
              <Route path="/schedule" element={<ScheduleAppointment />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;