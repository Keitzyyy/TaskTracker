'use client';

import { useState, useEffect } from 'react';

export default function TaskForm({ task, onSubmit, onCancel, isEditing = false }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (task && isEditing) {
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
    }
  }, [task, isEditing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!title.trim() || !description.trim()) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (title.length > 100) {
      setError('Title cannot exceed 100 characters');
      setLoading(false);
      return;
    }

    if (description.length > 500) {
      setError('Description cannot exceed 500 characters');
      setLoading(false);
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      status
    };

    await onSubmit(taskData);
    setLoading(false);
  };

  const handleCancel = () => {
    if (!isEditing) {
      setTitle('');
      setDescription('');
      setStatus('pending');
    }
    onCancel();
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8 max-w-2xl w-full mx-4">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {isEditing ? '✏️ Edit Task' : '✨ Create New Task'}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {isEditing ? 'Update your task details below' : 'Fill in the details to create your new task'}
        </p>
      </div>
      
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-400 text-red-700 dark:text-red-300 px-6 py-4 rounded-lg mb-6 shadow-sm">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3" htmlFor="title">
            Task Title *
          </label>
          <input
            className="w-full px-4 py-3 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400"
            id="title"
            type="text"
            placeholder="Enter a descriptive title for your task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
            maxLength={100}
          />
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {title.length}/100 characters
            </p>
            {title.length > 80 && (
              <span className="text-xs text-orange-500">⚠️ Getting long</span>
            )}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3" htmlFor="description">
            Description *
          </label>
          <textarea
            className="w-full px-4 py-3 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 placeholder-gray-500 dark:placeholder-gray-400 resize-none"
            id="description"
            rows="4"
            placeholder="Describe what needs to be done, any requirements, or additional notes..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {description.length}/500 characters
            </p>
            {description.length > 400 && (
              <span className="text-xs text-orange-500">⚠️ Getting long</span>
            )}
          </div>
        </div>

        {/* Only show status selection when editing existing tasks */}
        {isEditing && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3" htmlFor="status">
              Task Status
            </label>
            <select
              className="w-full px-4 py-3 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 cursor-pointer"
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={loading}
            >
              <option value="pending" className="py-2">⏳ Pending</option>
              <option value="in-progress" className="py-2">🚀 In Progress</option>
              <option value="completed" className="py-2">✅ Completed</option>
            </select>
          </div>
        )}
        
        <div className="flex gap-4 pt-4">
          <button
            className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                {isEditing ? 'Updating...' : 'Creating...'}
              </div>
            ) : (
              <div className="flex items-center justify-center">
                {isEditing ? '🔄 Update Task' : '✨ Create Task'}
              </div>
            )}
          </button>
          <button
            className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-semibold py-3 px-6 rounded-xl focus:outline-none focus:ring-4 focus:ring-gray-500/30 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            type="button"
            onClick={handleCancel}
            disabled={loading}
          >
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
