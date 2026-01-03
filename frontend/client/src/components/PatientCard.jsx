// src/components/PatientCard.js

import React from 'react';

const PatientCard = ({ patient, onEdit, onDelete }) => {
  const getGenderColor = (gender) => {
    const colors = {
      'Male': 'from-blue-500 to-cyan-600',
      'Female': 'from-pink-500 to-rose-600',
      'Other': 'from-purple-500 to-violet-600',
      'default': 'from-gray-500 to-gray-600'
    };
    return colors[gender] || colors.default;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getAgeGroup = (age) => {
    if (age < 18) return 'Pediatric';
    if (age < 65) return 'Adult';
    return 'Senior';
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 p-6 hover:-translate-y-2 transition-all duration-300 overflow-hidden relative">
      {/* Gender Badge */}
      <div className="absolute top-4 right-4">
        <span className={`px-3 py-1 bg-gradient-to-r ${getGenderColor(patient.gender)} text-white text-xs font-semibold rounded-full shadow-lg`}>
          {patient.gender}
        </span>
      </div>

      {/* Age Group Badge */}
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold rounded-full shadow-lg">
          {getAgeGroup(patient.age)}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-4 mt-8">
        <div>
          <h4 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-700 bg-clip-text text-transparent mb-1 truncate">
            {patient.name}
          </h4>
          <p className="text-3xl font-bold text-gray-800">{patient.age} yrs</p>
        </div>

        {patient.createdAt && (
          <p className="text-xs text-gray-500 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-lg inline-block font-medium">
            Registered: {formatDate(patient.createdAt)}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
        <button
          onClick={() => onEdit(patient)}
          className="flex-1 bg-gradient-to-r from-pink-500 to-rose-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-200 transition-all duration-300 text-sm"
          title="Edit patient"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(patient._id)}
          className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-200 transition-all duration-300 text-sm"
          title="Delete patient"
        >
          Delete
        </button>
      </div>

      {/* Hover overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-pink-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

export default PatientCard;
