// src/components/DoctorCard.js

import React from 'react';

const DoctorCard = ({ doctor, onEdit, onDelete }) => {
  const getSpecialtyColor = (specialty) => {
    const colors = {
      'Cardiology': 'from-red-500 to-red-600',
      'Neurology': 'from-purple-500 to-purple-600',
      'Pediatrics': 'from-blue-500 to-blue-600',
      'Orthopedics': 'from-orange-500 to-orange-600',
      'default': 'from-gray-500 to-gray-600'
    };
    return colors[specialty] || colors.default;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 p-6 hover:-translate-y-2 transition-all duration-300 overflow-hidden relative">
      {/* Specialty Badge */}
      <div className="absolute top-4 right-4">
        <span className={`px-3 py-1 bg-gradient-to-r ${getSpecialtyColor(doctor.specialty)} text-white text-xs font-semibold rounded-full shadow-lg`}>
          {doctor.specialty}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <div>
          <h4 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-700 bg-clip-text text-transparent mb-2 truncate">
            {doctor.name}
          </h4>
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
            {doctor.specialty}
          </p>
        </div>

        {doctor.createdAt && (
          <p className="text-xs text-gray-500 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-lg inline-block font-medium">
            Active since: {formatDate(doctor.createdAt)}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
        <button
          onClick={() => onEdit(doctor)}
          className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-200 transition-all duration-300 text-sm"
          title="Edit doctor"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(doctor._id)}
          className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-200 transition-all duration-300 text-sm"
          title="Delete doctor"
        >
          Delete
        </button>
      </div>

      {/* Hover overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

export default DoctorCard;
