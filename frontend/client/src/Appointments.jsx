// Appointments.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AppointmentCard from './components/AppointmentCard';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    date: ''
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Fetch appointments
  useEffect(() => {
    axios.get('http://localhost:5000/appointments')
      .then(response => setAppointments(response.data))
      .catch(error => console.error('Error fetching appointments:', error));
  }, []);

  // Handle form input changes (shared for add/edit)
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new appointment
  const handleAddAppointment = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/appointments/add', formData);
      setAppointments([...appointments, response.data]);
      setFormData({ patientName: '', doctorName: '', date: '' });
    } catch (error) {
      console.error('Error adding appointment:', error);
    }
  };

  // Update appointment
  const handleUpdateAppointment = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/appointments/update/${editingId}`, formData);
      setAppointments(appointments.map(app => 
        app._id === editingId ? response.data : app
      ));
      resetForm();
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  // Delete appointment
  const handleDeleteAppointment = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/appointments/delete/${id}`);
      setAppointments(appointments.filter(app => app._id !== id));
    } catch (error) {
      console.error('Error deleting appointment:', error);
    }
  };

  // Edit appointment
  const handleEditAppointment = (appointment) => {
    setFormData({
      patientName: appointment.patientName,
      doctorName: appointment.doctorName,
      date: appointment.date ? appointment.date.split('T')[0] : ''
    });
    setEditingId(appointment._id);
    setIsEditMode(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({ patientName: '', doctorName: '', date: '' });
    setEditingId(null);
    setIsEditMode(false);
  };

  return (
    <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
      {/* Form Column */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 sticky top-8">
          <h4 className="text-2xl font-bold text-gray-800 mb-6 bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
            {isEditMode ? 'Edit Appointment' : 'Add New Appointment'}
          </h4>
          
          <form onSubmit={isEditMode ? handleUpdateAppointment : handleAddAppointment} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Patient Name
              </label>
              <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 text-lg"
                placeholder="Enter patient name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Doctor Name
              </label>
              <input
                type="text"
                name="doctorName"
                value={formData.doctorName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 text-lg"
                placeholder="Enter doctor name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 text-lg"
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                {isEditMode ? 'Update Appointment' : 'Add Appointment'}
              </button>
              {isEditMode && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-gray-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* List Column */}
      <div className="lg:col-span-3">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-bold text-gray-800">
              Appointments ({appointments.length})
            </h3>
            <div className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-xl font-medium">
              {appointments.length} total
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {appointments.length > 0 ? (
              appointments.map(appointment => (
                <AppointmentCard
                  key={appointment._id}
                  appointment={appointment}
                  onEdit={handleEditAppointment}
                  onDelete={handleDeleteAppointment}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-semibold text-gray-700 mb-2">No appointments yet</h4>
                <p className="text-gray-500">Create your first appointment using the form above</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
