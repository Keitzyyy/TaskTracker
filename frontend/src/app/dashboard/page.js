'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import TaskStats from '../components/TaskStats';
import taskService from '../services/taskService';

export default function DashboardPage() {
  const { user, logout, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  
  // Task state
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  
  // UI state
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth');
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
      fetchStats();
    }
  }, [isAuthenticated]);

  const fetchTasks = async () => {
    try {
      setLoadingTasks(true);
      const response = await taskService.getTasks();
      setTasks(response.data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setError('Failed to load tasks');
    } finally {
      setLoadingTasks(false);
    }
  };

  const fetchStats = async () => {
    try {
      setLoadingStats(true);
      const response = await taskService.getTaskStats();
      setStats(response.data || {});
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoadingStats(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await taskService.createTask(taskData);
      setShowTaskForm(false);
      fetchTasks();
      fetchStats();
      setError('');
    } catch (error) {
      setError(error.message || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await taskService.updateTask(editingTask._id, taskData);
      setEditingTask(null);
      fetchTasks();
      fetchStats();
      setError('');
    } catch (error) {
      setError(error.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await taskService.deleteTask(taskId);
      fetchTasks();
      fetchStats();
      setError('');
    } catch (error) {
      setError(error.message || 'Failed to delete task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskService.updateTaskStatus(taskId, newStatus);
      fetchTasks();
      fetchStats();
      setError('');
    } catch (error) {
      setError(error.message || 'Failed to update task status');
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleCancelForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
    setError('');
  };

  const handleLogout = () => {
    logout();
    router.push('/auth');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-500 border-t-transparent mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 dark:text-slate-400 font-medium">Loading your dashboard...</p>
          <p className="text-slate-500 dark:text-slate-500 mt-2">Please wait while we prepare everything</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Navigation - 30% Secondary Color */}
      <nav className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg shadow-lg border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-slate-500 rounded-xl">
                <span className="text-2xl text-white">📋</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-300">
                Simple Task Tracker
              </h1>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-full">
                <span className="text-slate-600 dark:text-slate-300">
                  Welcome, <span className="font-semibold text-slate-800 dark:text-slate-200">{user?.username}</span>! 👋
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-slate-500 hover:bg-slate-600 text-white font-semibold py-2 px-6 rounded-xl focus:outline-none focus:ring-4 focus:ring-slate-500/30 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Error Display - 10% Accent Color */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 text-red-700 dark:text-red-300 px-6 py-4 rounded-xl mb-8 shadow-lg">
            <div className="flex items-center">
              <svg className="w-6 h-6 mr-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Task Statistics - 60% Dominant, 30% Secondary, 10% Accent */}
        <TaskStats stats={stats} loading={loadingStats} />

        {/* Action Buttons - 30% Secondary, 10% Accent */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2">
              🎯 Task Management
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Organize, track, and complete your tasks efficiently
            </p>
          </div>
          <button
            onClick={() => setShowTaskForm(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <span className="text-xl">✨</span>
            Create New Task
          </button>
        </div>

        {/* Task Form Modal - 60% Dominant, 30% Secondary, 10% Accent */}
        {showTaskForm && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <TaskForm
                task={editingTask}
                onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                onCancel={handleCancelForm}
                isEditing={!!editingTask}
              />
            </div>
          </div>
        )}

        {/* Task List - 60% Dominant, 30% Secondary, 10% Accent */}
        <TaskList
          tasks={tasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onStatusChange={handleStatusChange}
          loading={loadingTasks}
        />
      </main>
    </div>
  );
}
