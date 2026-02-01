import { useState } from 'react'
import Navbar from '../components/Navbar'

function Projects() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const categories = ['All', 'AI/ML', 'Web Dev', 'Mobile', 'IoT', 'Data Science', 'Design']

  const projects = [
    {
      id: 1,
      title: 'AI-Powered Study Assistant',
      description: 'Developing an intelligent study companion that uses natural language processing to help students understand complex topics and create personalized study plans.',
      admin: 'Ronak Sir',
      department: 'Computer Science',
      deadline: 'March 15, 2026',
      teamSize: '6 students',
      currentMembers: 4,
      category: 'AI/ML',
      skills: ['Python', 'TensorFlow', 'NLP'],
      difficulty: 'Advanced',
      duration: '4 months',
      status: 'Open',
      applicants: 12
    },
    {
      id: 2,
      title: 'Campus Navigation App',
      description: 'Building a mobile application for indoor navigation across campus buildings using augmented reality and real-time location services.',
      admin: 'Mrugendra Sir',
      department: 'Mobile Computing',
      deadline: 'April 20, 2026',
      teamSize: '5 students',
      currentMembers: 3,
      category: 'Mobile',
      skills: ['React Native', 'ARKit', 'Firebase'],
      difficulty: 'Intermediate',
      duration: '3 months',
      status: 'Open',
      applicants: 8
    },
    {
      id: 3,
      title: 'Sustainable Energy Dashboard',
      description: 'Creating a real-time monitoring and visualization system for tracking campus energy consumption and promoting sustainable practices.',
      admin: 'Martin Sir',
      department: 'Environmental Engineering',
      deadline: 'May 1, 2026',
      teamSize: '4 students',
      currentMembers: 4,
      category: 'IoT',
      skills: ['React', 'Node.js', 'IoT Sensors'],
      difficulty: 'Intermediate',
      duration: '3 months',
      status: 'Filled',
      applicants: 15
    },
    {
      id: 4,
      title: 'Predictive Analytics for Student Success',
      description: 'Analyzing historical student data to identify patterns and predict academic outcomes, enabling early intervention strategies.',
      admin: 'Deep Sir',
      department: 'Data Science',
      deadline: 'March 30, 2026',
      teamSize: '5 students',
      currentMembers: 2,
      category: 'Data Science',
      skills: ['Python', 'R', 'Machine Learning'],
      difficulty: 'Advanced',
      duration: '5 months',
      status: 'Open',
      applicants: 20
    },
    {
      id: 5,
      title: 'Collaborative Code Review Platform',
      description: 'Developing a web-based platform that enhances code review processes with AI-assisted suggestions and team collaboration features.',
      admin: 'Mrugendra Sir',
      department: 'Software Engineering',
      deadline: 'April 10, 2026',
      teamSize: '6 students',
      currentMembers: 3,
      category: 'Web Dev',
      skills: ['React', 'Node.js', 'MongoDB'],
      difficulty: 'Advanced',
      duration: '4 months',
      status: 'Open',
      applicants: 18
    },
    {
      id: 6,
      title: 'Smart Campus Parking System',
      description: 'IoT-based solution for real-time parking availability tracking and automated parking spot reservation across campus.',
      admin: 'Mrugendra Sir',
      department: 'Computer Engineering',
      deadline: 'May 15, 2026',
      teamSize: '5 students',
      currentMembers: 2,
      category: 'IoT',
      skills: ['Arduino', 'Python', 'Cloud Computing'],
      difficulty: 'Intermediate',
      duration: '4 months',
      status: 'Open',
      applicants: 10
    },
    {
      id: 7,
      title: 'University Brand Identity System',
      description: 'Creating a comprehensive design system and brand guidelines for university digital platforms and marketing materials.',
      admin: 'Martin Sir',
      department: 'Design',
      deadline: 'April 5, 2026',
      teamSize: '4 students',
      currentMembers: 1,
      category: 'Design',
      skills: ['Figma', 'Illustration', 'UI/UX'],
      difficulty: 'Beginner',
      duration: '3 months',
      status: 'Open',
      applicants: 6
    },
    {
      id: 8,
      title: 'Blockchain-Based Certificate Verification',
      description: 'Implementing a decentralized system for issuing and verifying academic certificates using blockchain technology.',
      admin: 'Ronak Sir',
      department: 'Computer Science',
      deadline: 'June 1, 2026',
      teamSize: '5 students',
      currentMembers: 3,
      category: 'Web Dev',
      skills: ['Solidity', 'Web3', 'React'],
      difficulty: 'Advanced',
      duration: '5 months',
      status: 'Open',
      applicants: 14
    }
  ]

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleApply = (projectTitle) => {
    console.log(`Applied to project: ${projectTitle}`)
    // Backend integration will go here
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12 animate-slide-up">
            <h1 className="text-5xl font-display font-bold gradient-text mb-3">
              Explore Projects 🚀
            </h1>
            <p className="text-xl text-slate-600 font-medium">
              Find the perfect project to collaborate on and grow your skills
            </p>
          </div>

          {/* Search and Filter */}
          <div className="glass rounded-2xl p-6 mb-8 animate-scale-in backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              {/* Search */}
              <div className="flex-1 relative group w-full">
                <input
                  type="text"
                  placeholder="Search projects by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-black placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 hover:bg-white/10"
                />
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-400 transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Optional: Filter Button */}
              <button className="md:w-auto w-full px-6 py-3.5 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-xl font-semibold whitespace-nowrap transition-all duration-300 ${selectedCategory === category
                    ? 'bg-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="glass rounded-2xl p-6 card-hover animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-display font-bold text-slate-800 mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {project.admin} • {project.department}
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-bold ${project.status === 'Open'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-slate-100 text-slate-600'
                }`}>
                {project.status}
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-600 mb-4 line-clamp-3">
              {project.description}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Due: {project.deadline}
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Team: {project.teamSize}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105">
                View Details
              </button>
              {project.status === 'Open' && (
                <button
                  onClick={() => handleApply(project.title)}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/50 hover:scale-105"
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-display font-bold text-slate-800 mb-2">
            No projects found
          </h3>
          <p className="text-slate-600">
            Try adjusting your search or filter to find what you're looking for
          </p>
        </div>
      )}
    </div>
  )
}

export default Projects