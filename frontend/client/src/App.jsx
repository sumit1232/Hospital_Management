// App.js - FIXED Router Context Issue
import React from 'react';
import {
  Routes, Route,
  Link, useLocation
} from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';  // Import separately
import Appointments from './Appointments';
import Doctors from './Doctors';
import Patients from './components/Patients';

function AppContent() {  // Move useLocation inside Router context
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
          Hospital Management App
        </h1>
        <p className="text-gray-600 text-lg">Manage Patients, Doctors & Appointments</p>
      </header>

      {/* Navigation */}
      <nav className="max-w-4xl mx-auto mb-12">
        <ul className="flex flex-col md:flex-row gap-4 justify-center bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/50">
          <li>
            <Link 
              to="/appointments" 
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                location.pathname === '/appointments' 
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 transform scale-105' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50 border-2 border-transparent hover:border-blue-200'
              }`}
            >
              Appointments
            </Link>
          </li>
          <li>
            <Link 
              to="/doctors" 
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                location.pathname === '/doctors' 
                  ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/25 transform scale-105' 
                  : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 border-2 border-transparent hover:border-emerald-200'
              }`}
            >
              Doctors
            </Link>
          </li>
          <li>
            <Link 
              to="/patients" 
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                location.pathname === '/patients' 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/25 transform scale-105' 
                  : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50 border-2 border-transparent hover:border-purple-200'
              }`}
            >
              Patients
            </Link>
          </li>
        </ul>
      </nav>

      {/* Routes */}
      <main className="max-w-6xl mx-auto">
        <Routes>
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/" element={<Appointments />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/patients" element={<Patients />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>  {/* Router WRAPS the component using useLocation */}
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
