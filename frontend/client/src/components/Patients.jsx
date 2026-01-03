// Patients.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PatientCard from './PatientCard';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: ''
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Fetch patients
  useEffect(() => {
    axios.get('http://localhost:5000/patients')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new patient
  const handleAddPatient = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/patients/add', formData);
      setPatients([...patients, response.data]);
      resetForm();
    } catch (error) {
      console.error('Error adding patient:', error);
    }
  };

  // Update patient
  const handleUpdatePatient = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/patients/update/${editingId}`, formData);
      setPatients(patients.map(patient => patient._id === editingId ? response.data : patient));
      resetForm();
    } catch (error) {
      console.error('Error updating patient:', error);
    }
  };

  // Delete patient
  const handleDeletePatient = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/patients/delete/${id}`);
      setPatients(patients.filter(patient => patient._id !== id));
    } catch (error) {
      console.error('Error deleting patient:', error);
    }
  };

  // Edit patient
  const handleEditPatient = (patient) => {
    setFormData({
      name: patient.name,
      age: patient.age,
      gender: patient.gender
    });
    setEditingId(patient._id);
    setIsEditMode(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({ name: '', age: '', gender: '' });
    setEditingId(null);
    setIsEditMode(false);
  };

  return (
    <div className="grid lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
      {/* Form Column */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 sticky top-8">
          <h4 className="text-2xl font-bold text-gray-800 mb-6 bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">
            {isEditMode ? 'Edit Patient' : 'Add New Patient'}
          </h4>
          
          <form onSubmit={isEditMode ? handleUpdatePatient : handleAddPatient} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Patient Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:ring-4 focus:ring-pink-100 transition-all duration-300 text-lg"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Age
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                min="0"
                max="120"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 text-lg"
                placeholder="30"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all duration-300 text-lg"
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-200"
              >
                {isEditMode ? 'Update Patient' : 'Add Patient'}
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
              Patients ({patients.length})
            </h3>
            <div className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-xl font-medium">
              {patients.length} registered
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {patients.length > 0 ? (
              patients.map(patient => (
                <PatientCard
                  key={patient._id}
                  patient={patient}
                  onEdit={handleEditPatient}
                  onDelete={handleDeletePatient}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h4 className="text-2xl font-semibold text-gray-700 mb-2">No patients yet</h4>
                <p className="text-gray-500">Add your first patient using the form above</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Patients;
