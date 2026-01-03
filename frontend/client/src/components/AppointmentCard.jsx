// src/components/AppointmentCard.js

import React from 'react';

const AppointmentCard = ({ appointment, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 p-6 hover:-translate-y-2 transition-all duration-300 overflow-hidden relative">
      {/* Badge */}
      <div className="absolute top-4 right-4">
        <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-semibold rounded-full shadow-lg">
          {formatDate(appointment.date)}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <div>
          <h4 className="text-xl font-bold text-gray-800 mb-1 truncate">
            {appointment.patientName}
          </h4>
          <p className="text-blue-600 font-semibold text-lg">{appointment.doctorName}</p>
        </div>

        {appointment.createdAt && (
          <p className="text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-lg inline-block">
            Created: {formatDate(appointment.createdAt)}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
        <button
          onClick={() => onEdit(appointment)}
          className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-200 transition-all duration-300 text-sm"
          title="Edit appointment"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(appointment._id)}
          className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-200 transition-all duration-300 text-sm"
          title="Delete appointment"
        >
          Delete
        </button>
      </div>

      {/* Hover overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};

export default AppointmentCard;
