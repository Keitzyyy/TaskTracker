'use client';

import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decorative Elements - 60% Dominant with subtle accents */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-200/30 dark:bg-slate-700/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-slate-300/20 dark:bg-slate-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-slate-200/10 dark:bg-slate-700/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-4xl mx-auto relative z-10">
        {/* Header Section - 60% Dominant, 30% Secondary, 10% Accent */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            Simple Task Tracker
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {isLogin 
              ? 'Welcome back! Sign in to continue managing your tasks and boost your productivity.' 
              : 'Join thousands of users who are already organizing their life with our powerful task management system.'
            }
          </p>
        </div>

        {/* Form Container - 60% Dominant, 30% Secondary, 10% Accent */}
        <div className="relative">
          {isLogin ? (
            <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </div>


      </div>
    </div>
  );
}
