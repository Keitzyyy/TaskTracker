'use client';

export default function TaskStats({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-6 animate-pulse border border-slate-200 dark:border-slate-700">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-lg mb-3"></div>
            <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
          </div>
        ))}
      </div>
    );
  }

  const totalTasks = stats.total || 0;
  const pendingTasks = stats.pending || 0;
  const inProgressTasks = stats.inProgress || 0;
  const completedTasks = stats.completed || 0;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getStatusColor = (type) => {
    switch (type) {
      case 'total':
        return 'from-slate-500 to-slate-600';
      case 'pending':
        return 'from-amber-500 to-orange-500';
      case 'inProgress':
        return 'from-blue-500 to-cyan-500';
      case 'completed':
        return 'from-emerald-500 to-green-500';
      default:
        return 'from-slate-400 to-slate-500';
    }
  };

  const getStatusIcon = (type) => {
    switch (type) {
      case 'total':
        return '📊';
      case 'pending':
        return '⏳';
      case 'inProgress':
        return '🚀';
      case 'completed':
        return '✅';
      default:
        return '📋';
    }
  };

  const statCards = [
    {
      title: 'Total Tasks',
      value: totalTasks,
      type: 'total',
      description: 'All tasks in your list',
      gradient: 'from-slate-500 to-slate-600'
    },
    {
      title: 'Pending',
      value: pendingTasks,
      type: 'pending',
      description: 'Tasks waiting to start',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      title: 'In Progress',
      value: inProgressTasks,
      type: 'inProgress',
      description: 'Tasks currently being worked on',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Completed',
      value: completedTasks,
      type: 'completed',
      description: 'Tasks finished successfully',
      gradient: 'from-emerald-500 to-green-500'
    }
  ];

  return (
    <div className="space-y-8 mb-8">
      {/* Statistics Cards - 60% Dominant Background, 30% Secondary Structure, 10% Accent Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div key={stat.type} className="group bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl rounded-2xl p-6 border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.gradient} text-white shadow-lg`}>
                <span className="text-2xl">{getStatusIcon(stat.type)}</span>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  {stat.title}
                </p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-slate-800 dark:text-slate-200 mb-2 group-hover:scale-110 transition-transform duration-200">
                {stat.value}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {stat.description}
              </p>
            </div>
            <div className={`mt-4 h-1 bg-gradient-to-r ${stat.gradient} rounded-full opacity-75`}></div>
          </div>
        ))}
      </div>

      {/* Progress Bar - 60% Dominant, 30% Secondary, 10% Accent */}
      <div className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-3">
            🎯 Overall Progress
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Track your productivity and completion rate
          </p>
        </div>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📈</span>
            <span className="text-lg font-medium text-slate-700 dark:text-slate-300">Completion Rate</span>
          </div>
          <div className="text-right">
            <span className="text-4xl font-bold text-blue-500">
              {completionRate}%
            </span>
            <p className="text-sm text-slate-500 dark:text-slate-400">Complete</p>
          </div>
        </div>
        
        <div className="relative">
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 overflow-hidden">
            <div
              className="h-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-transparent"></div>
        </div>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
            <div className="text-2xl mb-2">⏳</div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Pending</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {pendingTasks}
            </p>
          </div>
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <div className="text-2xl mb-2">🚀</div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">In Progress</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {inProgressTasks}
            </p>
          </div>
          <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
            <div className="text-2xl mb-2">✅</div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Completed</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {completedTasks}
            </p>
          </div>
        </div>
      </div>


    </div>
  );
}
