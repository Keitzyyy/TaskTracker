'use client';

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function RegisterForm({ onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (!username.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters long');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    const result = await register(username, password);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg shadow-2xl rounded-3xl p-8 border border-slate-200 dark:border-slate-700">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-slate-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <span className="text-3xl text-white">✨</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2">
            Join Us Today!
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Create your account and start organizing tasks
          </p>
        </div>
        
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 text-red-700 dark:text-red-300 px-6 py-4 rounded-xl mb-6 shadow-lg">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3" htmlFor="username">
              👤 Username
            </label>
            <div className="relative">
              <input
                className="w-full px-4 py-4 pl-12 text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all duration-200 placeholder-slate-500 dark:placeholder-slate-400"
                id="username"
                type="text"
                placeholder="Choose a unique username (min 3 characters)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${username.length >= 3 ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {username.length >= 3 ? '✓ Username length OK' : 'Username must be at least 3 characters'}
              </span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3" htmlFor="password">
              🔒 Password
            </label>
            <div className="relative">
              <input
                className="w-full px-4 py-4 pl-12 text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all duration-200 placeholder-slate-500 dark:placeholder-slate-400"
                id="password"
                type="password"
                placeholder="Create a strong password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${password.length >= 6 ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {password.length >= 6 ? '✓ Password length OK' : 'Password must be at least 6 characters'}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3" htmlFor="confirmPassword">
              🔐 Confirm Password
            </label>
            <div className="relative">
              <input
                className="w-full px-4 py-4 pl-12 text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all duration-200 placeholder-slate-500 dark:placeholder-slate-400"
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${password === confirmPassword && confirmPassword.length > 0 ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {password === confirmPassword && confirmPassword.length > 0 ? '✓ Passwords match' : 'Passwords must match'}
              </span>
            </div>
          </div>
          
          <button
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Creating Account...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span className="mr-2">🎉</span>
                Create Account
              </div>
            )}
          </button>
        </form>
        
        <div className="text-center mt-8">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Already have an account?{' '}
            <button
              onClick={onSwitchToLogin}
              className="text-emerald-500 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300 font-semibold transition-colors duration-200 hover:underline"
            >
              Sign in here 🔐
            </button>
          </p>
        </div>

        {/* Decorative Elements - 10% Accent */}
        <div className="absolute top-4 right-4 w-20 h-20 bg-emerald-400/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-slate-400/20 rounded-full blur-xl"></div>
      </div>
    </div>
  );
}
