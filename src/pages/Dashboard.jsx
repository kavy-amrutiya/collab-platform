import Navbar from '../components/Navbar'

function Dashboard() {
  const stats = [
    { 
      label: 'Active Projects', 
      value: '12', 
      change: '+3 this week',
      trend: 'up',
      icon: '📊', 
      color: 'from-blue-500 to-blue-600',
      bgPattern: 'from-blue-50 to-blue-100'
    },
    { 
      label: 'Applications', 
      value: '5', 
      change: '2 pending',
      trend: 'neutral',
      icon: '📝', 
      color: 'from-indigo-500 to-indigo-600',
      bgPattern: 'from-indigo-50 to-indigo-100'
    },
    { 
      label: 'Collaborators', 
      value: '28', 
      change: '+5 this month',
      trend: 'up',
      icon: '👥', 
      color: 'from-purple-500 to-purple-600',
      bgPattern: 'from-purple-50 to-purple-100'
    },
    { 
      label: 'Completed', 
      value: '3', 
      change: '100% success',
      trend: 'up',
      icon: '✅', 
      color: 'from-green-500 to-green-600',
      bgPattern: 'from-green-50 to-green-100'
    }
  ]

  const recentProjects = [
    {
      id: 1,
      title: 'AI-Powered Study Assistant',
      description: 'Building an intelligent study companion using machine learning and natural language processing',
      deadline: '2 weeks left',
      progress: 65,
      team: '4/6 members',
      admin: 'Ronak Sir',
      tags: ['AI', 'Python', 'Machine Learning'],
      priority: 'high',
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'Campus Navigation App',
      description: 'Mobile app for indoor navigation across campus buildings with AR features',
      deadline: '1 month left',
      progress: 40,
      team: '3/5 members',
      admin: 'Mrugendra Sir',
      tags: ['React Native', 'Maps', 'Mobile'],
      priority: 'medium',
      status: 'In Progress'
    },
    {
      id: 3,
      title: 'Sustainable Energy Dashboard',
      description: 'Real-time monitoring system for campus energy consumption and sustainability',
      deadline: '3 weeks left',
      progress: 80,
      team: '5/5 members',
      admin: 'Martin Sir',
      tags: ['IoT', 'React', 'Data Viz'],
      priority: 'high',
      status: 'In Progress'
    }
  ]

  const recentActivity = [
    { action: 'Applied to', project: 'AI-Powered Study Assistant', time: '2 hours ago', icon: '📝', color: 'bg-blue-100 text-blue-600' },
    { action: 'Joined team', project: 'Campus Navigation App', time: '5 hours ago', icon: '👥', color: 'bg-green-100 text-green-600' },
    { action: 'Completed milestone', project: 'Sustainable Energy Dashboard', time: '1 day ago', icon: '🎯', color: 'bg-purple-100 text-purple-600' },
    { action: 'Updated profile', project: 'Added new skills', time: '2 days ago', icon: '⚙️', color: 'bg-orange-100 text-orange-600' }
  ]

  const upcomingDeadlines = [
    { project: 'AI Study Assistant - Prototype Demo', date: 'Feb 15, 2026', daysLeft: 14, urgent: false },
    { project: 'Energy Dashboard - Final Report', date: 'Feb 20, 2026', daysLeft: 19, urgent: false },
    { project: 'Navigation App - UI Review', date: 'Feb 8, 2026', daysLeft: 7, urgent: true }
  ]

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Hero Section */}
          <div className="mb-12 animate-slide-up relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full opacity-20 blur-3xl animate-float"></div>
            <div className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl animate-scale-in shadow-lg">
                  👋
                </div>
                <div>
                  <h1 className="text-5xl font-display font-bold gradient-text">
                    Welcome back, Kavy!
                  </h1>
                  <p className="text-lg text-slate-600 font-medium mt-1">
                    Friday, January 31, 2026 • You have 3 tasks due this week
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="relative glass rounded-2xl p-6 card-hover animate-scale-in overflow-hidden group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgPattern} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-3xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                      {stat.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-display font-bold text-slate-800 mb-1">
                        {stat.value}
                      </div>
                      <div className={`text-xs font-semibold flex items-center gap-1 justify-end ${
                        stat.trend === 'up' ? 'text-green-600' : 'text-slate-500'
                      }`}>
                        {stat.trend === 'up' && (
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                          </svg>
                        )}
                        {stat.change}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-600">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Recent Projects - 2/3 width */}
            <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-display font-bold text-slate-800 flex items-center gap-3">
                  <span className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-xl">
                    🚀
                  </span>
                  Your Projects
                </h2>
                <a
                  href="/projects"
                  className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors flex items-center gap-2 group"
                >
                  View all
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

              <div className="space-y-4">
                {recentProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className="glass rounded-2xl p-6 card-hover animate-scale-in"
                    style={{ animationDelay: `${(index + 4) * 0.1}s` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-display font-bold text-slate-800">
                            {project.title}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            project.priority === 'high' 
                              ? 'bg-red-100 text-red-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {project.priority === 'high' ? '🔥 High Priority' : '⭐ Medium'}
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm mb-3">
                          {project.description}
                        </p>
                        <div className="text-xs text-slate-500 flex items-center gap-2">
                          <span className="font-semibold">Led by:</span>
                          <span>{project.admin}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-semibold text-slate-700">Progress</span>
                        <span className="font-bold text-indigo-600">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-lg"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-slate-600 font-medium">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {project.deadline}
                        </div>
                        <div className="flex items-center gap-1 text-slate-600 font-medium">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          {project.team}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar - 1/3 width */}
            <div className="space-y-6">
              {/* Upcoming Deadlines */}
              <div className="glass rounded-2xl p-6 animate-scale-in" style={{ animationDelay: '0.5s' }}>
                <h3 className="text-xl font-display font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📅</span>
                  Upcoming Deadlines
                </h3>
                <div className="space-y-3">
                  {upcomingDeadlines.map((item, index) => (
                    <div 
                      key={index}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-md ${
                        item.urgent 
                          ? 'border-red-200 bg-red-50 hover:border-red-300' 
                          : 'border-slate-200 bg-white hover:border-indigo-300'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-semibold text-slate-800 flex-1">
                          {item.project}
                        </p>
                        {item.urgent && (
                          <span className="text-red-600 text-xs font-bold">⚠️</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">{item.date}</span>
                        <span className={`font-bold ${
                          item.urgent ? 'text-red-600' : 'text-indigo-600'
                        }`}>
                          {item.daysLeft} days
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="glass rounded-2xl p-6 animate-scale-in" style={{ animationDelay: '0.6s' }}>
                <h3 className="text-xl font-display font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-3 bg-white rounded-xl border-2 border-slate-100 hover:border-indigo-200 transition-all duration-300"
                    >
                      <div className={`w-8 h-8 rounded-lg ${activity.color} flex items-center justify-center text-sm flex-shrink-0`}>
                        {activity.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-800">
                          <span className="font-semibold">{activity.action}</span>{' '}
                          <span className="text-slate-600">{activity.project}</span>
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Quick Actions */}
          <div className="glass rounded-2xl p-8 animate-scale-in" style={{ animationDelay: '0.7s' }}>
            <h2 className="text-2xl font-display font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-2 border-blue-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="font-bold text-slate-700 text-center">Create Project</span>
              </button>
              <button className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl border-2 border-indigo-200 hover:border-indigo-400 hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <span className="font-bold text-slate-700 text-center">Browse Projects</span>
              </button>
              <button className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="font-bold text-slate-700 text-center">Update Profile</span>
              </button>
              <button className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border-2 border-green-200 hover:border-green-400 hover:shadow-lg transition-all duration-300 group">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <span className="font-bold text-slate-700 text-center">Messages</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard