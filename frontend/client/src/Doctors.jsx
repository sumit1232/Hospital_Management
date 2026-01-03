// Doctors.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DoctorCard from './components/DoctorCard';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    specialty: ''
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Fetch doctors
  useEffect(() => {
    axios.get('http://localhost:5000/doctors')
      .then(response => setDoctors(response.data))
      .catch(error => console.error('Error fetching doctors:', error));
  }, []);

  // Handle form input changes (shared for add/edit)
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new doctor
  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/doctors/add', formData);
      setDoctors([...doctors, response.data]);
      resetForm();
    } catch (error) {
      console.error('Error adding doctor:', error);
    }
  };

  // Update doctor
  const handleUpdateDoctor = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/doctors/update/${editingId}`, formData);
      setDoctors(doctors.map(doc => doc._id === editingId ? response.data : doc));
      resetForm();
    } catch (error) {
      console.error('Error updating doctor:', error);
    }
  };

  // Delete doctor
  const handleDeleteDoctor = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/doctors/delete/${id}`);
      setDoctors(doctors.filter(doc => doc._id !== id));
    } catch (error) {
      console.error('Error deleting doctor:', error);
    }
  };

  // Edit doctor
  const handleEditDoctor = (doctor) => {
    setFormData({
      name: doctor.name,
      specialty: doctor.specialty
    });
    setEditingId(doctor._id);
    setIsEditMode(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({ name: '', specialty: '' });
    setEditingId(null);
    setIsEditMode(false);
  };

  return (
    <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
      {/* Form Column */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 sticky top-8">
          <h4 className="text-2xl font-bold text-gray-800 mb-6 bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
            {isEditMode ? 'Edit Doctor' : 'Add New Doctor'}
          </h4>
          
          <form onSubmit={isEditMode ? handleUpdateDoctor : handleAddDoctor} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Doctor Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 text-lg"
                placeholder="Dr. John Smith"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Specialty
              </label>
              <input
                type="text"
                name="specialty"
                value={formData.specialty}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 text-lg"
                placeholder="Cardiology, Neurology, etc."
                required
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-200"
              >
                {isEditMode ? 'Update Doctor' : 'Add Doctor'}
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
              Doctors ({doctors.length})
            </h3>
            <div className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-xl font-medium">
              {doctors.length} active
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {doctors.length > 0 ? (
              doctors.map(doctor => (
                <DoctorCard
                  key={doctor._id}
                  doctor={doctor}
                  onEdit={handleEditDoctor}
                  onDelete={handleDeleteDoctor}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-semibold text-gray-700 mb-2">No doctors yet</h4>
                <p className="text-gray-500">Add your first doctor using the form above</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctors;
