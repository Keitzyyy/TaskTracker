'use client';

import { useState } from 'react';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 dark:from-yellow-500 dark:to-yellow-600 dark:text-yellow-100';
      case 'in-progress':
        return 'bg-gradient-to-r from-blue-400 to-blue-500 text-blue-900 dark:from-blue-500 dark:to-blue-600 dark:text-blue-100';
      case 'completed':
        return 'bg-gradient-to-r from-green-400 to-green-500 text-green-900 dark:from-green-500 dark:to-green-600 dark:text-green-100';
      default:
        return 'bg-gradient-to-r from-gray-400 to-gray-500 text-gray-900 dark:from-gray-500 dark:to-gray-600 dark:text-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'in-progress':
        return '🚀';
      case 'completed':
        return '✅';
      default:
        return '📋';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'in-progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setIsDeleting(true);
      await onDelete(task._id);
      setIsDeleting(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    if (newStatus !== task.status) {
      await onStatusChange(task._id, newStatus);
    }
  };

  return (
    <div className="group bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
      {/* Header with Title and Status */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white pr-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          {task.title}
        </h3>
        <span className={`px-3 py-1.5 text-xs font-bold rounded-full shadow-md ${getStatusColor(task.status)} flex items-center gap-1`}>
          <span className="text-sm">{getStatusIcon(task.status)}</span>
          {getStatusText(task.status)}
        </span>
      </div>
      
      {/* Description */}
      <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 leading-relaxed">
        {task.description}
      </p>
      
      {/* Timestamps */}
      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div className="flex items-center gap-2">
          <span className="text-blue-500">📅</span>
          <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-green-500">🔄</span>
          <span>Updated: {new Date(task.updatedAt).toLocaleDateString()}</span>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <button
            onClick={() => onEdit(task)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            ✏️ Edit
          </button>
          
          <select
            value={task.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-200 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            <option value="pending">⏳ Pending</option>
            <option value="in-progress">🚀 In Progress</option>
            <option value="completed">✅ Completed</option>
          </select>
        </div>
        
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isDeleting ? (
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              Deleting...
            </div>
          ) : (
            '🗑️ Delete'
          )}
        </button>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
}
