import { useState } from 'react'
import Navbar from '../components/Navbar'

function Profile() {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    major: '',
    year: '',
    bio: '',
    skills: [],
    interests: [],
    github: '',
    linkedin: '',
    portfolio: '',
    profilePhoto: null
  })

  const [skillInput, setSkillInput] = useState('')
  const [interestInput, setInterestInput] = useState('')
  const [previewMode, setPreviewMode] = useState(false)

  // Suggested skills and interests for quick add
  const suggestedSkills = ['Python', 'JavaScript', 'React', 'Node.js', 'Java', 'C++', 'SQL', 'Machine Learning', 'UI/UX Design', 'Data Analysis']
  const suggestedInterests = ['Web Development', 'Mobile Apps', 'AI/ML', 'Data Science', 'Cybersecurity', 'Cloud Computing', 'Game Development', 'IoT', 'Blockchain']

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addSkill = (skill = null) => {
    const skillToAdd = skill || skillInput.trim()
    if (skillToAdd && !formData.skills.includes(skillToAdd)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillToAdd]
      })
      setSkillInput('')
    }
  }

  const removeSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    })
  }

  const addInterest = (interest = null) => {
    const interestToAdd = interest || interestInput.trim()
    if (interestToAdd && !formData.interests.includes(interestToAdd)) {
      setFormData({
        ...formData,
        interests: [...formData.interests, interestToAdd]
      })
      setInterestInput('')
    }
  }

  const removeInterest = (interestToRemove) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter(interest => interest !== interestToRemove)
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Profile Data:', formData)
    // Backend integration will go here
  }

  const calculateProgress = () => {
    const fields = ['fullName', 'studentId', 'major', 'year', 'bio']
    const completed = fields.filter(field => formData[field]).length
    const skillsBonus = formData.skills.length > 0 ? 1 : 0
    const interestsBonus = formData.interests.length > 0 ? 1 : 0
    const linksBonus = (formData.github || formData.linkedin || formData.portfolio) ? 1 : 0
    return Math.round(((completed + skillsBonus + interestsBonus + linksBonus) / 8) * 100)
  }

  const progress = calculateProgress()

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced Header with Progress */}
          <div className="mb-12 animate-slide-up relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 blur-3xl animate-float"></div>
            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-5xl font-display font-bold gradient-text mb-3">
                    Build Your Profile 👤
                  </h1>
                  <p className="text-xl text-slate-600 font-medium">
                    Showcase your skills and stand out to project leads
                  </p>
                </div>
                <button
                  onClick={() => setPreviewMode(!previewMode)}
                  className="px-6 py-3 bg-white border-2 border-indigo-200 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-all duration-300 flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {previewMode ? 'Edit Mode' : 'Preview'}
                </button>
              </div>

              {/* Progress Bar */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-slate-700">Profile Completion</span>
                  <span className="font-bold text-2xl gradient-text">{progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  {progress === 100 ? '🎉 Your profile is complete!' : progress >= 50 ? 'Almost there! Keep going.' : 'Fill in your details to get started.'}
                </p>
              </div>
            </div>
          </div>

          {/* Preview Mode */}
          {previewMode && (
            <div className="mb-8 animate-scale-in">
              <div className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="text-2xl">👁️</span>
                  Profile Preview
                </h3>
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border-2 border-indigo-100">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                      {formData.fullName ? formData.fullName.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-3xl font-display font-bold text-slate-800 mb-1">
                        {formData.fullName || 'Your Name'}
                      </h4>
                      <p className="text-slate-600 mb-2">
                        {formData.major || 'Your Major'} • {formData.year || 'Year'}
                      </p>
                      <p className="text-sm text-slate-500">
                        Student ID: {formData.studentId || 'Not provided'}
                      </p>
                    </div>
                  </div>
                  
                  {formData.bio && (
                    <div className="mb-6">
                      <h5 className="font-semibold text-slate-700 mb-2">About</h5>
                      <p className="text-slate-600">{formData.bio}</p>
                    </div>
                  )}

                  {formData.skills.length > 0 && (
                    <div className="mb-6">
                      <h5 className="font-semibold text-slate-700 mb-3">Skills</h5>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.map((skill, i) => (
                          <span key={i} className="px-4 py-2 bg-white text-indigo-700 rounded-lg font-semibold border-2 border-indigo-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {formData.interests.length > 0 && (
                    <div className="mb-6">
                      <h5 className="font-semibold text-slate-700 mb-3">Interests</h5>
                      <div className="flex flex-wrap gap-2">
                        {formData.interests.map((interest, i) => (
                          <span key={i} className="px-4 py-2 bg-white text-purple-700 rounded-lg font-semibold border-2 border-purple-200">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {formData.github && (
                      <a href={formData.github} className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        GitHub
                      </a>
                    )}
                    {formData.linkedin && (
                      <a href={formData.linkedin} className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all">
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        LinkedIn
                      </a>
                    )}
                    {formData.portfolio && (
                      <a href={formData.portfolio} className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                        Portfolio
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          {!previewMode && (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="glass rounded-2xl p-8 animate-scale-in">
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="text-2xl">📋</span>
                  Personal Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Student ID *
                    </label>
                    <input
                      type="text"
                      name="studentId"
                      value={formData.studentId}
                      onChange={handleChange}
                      required
                      placeholder="STU123456"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Major / Program *
                    </label>
                    <input
                      type="text"
                      name="major"
                      value={formData.major}
                      onChange={handleChange}
                      required
                      placeholder="Computer Science"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Year of Study *
                    </label>
                    <select
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      required
                      className="input-field"
                    >
                      <option value="">Select year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Graduate">Graduate</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Bio / About Yourself *
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell us about yourself, your interests, what you're passionate about, and what you hope to achieve..."
                    className="input-field resize-none"
                  ></textarea>
                  <div className="flex justify-end mt-1">
                    <span className="text-xs text-slate-500">{formData.bio.length} characters</span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="glass rounded-2xl p-8 animate-scale-in" style={{ animationDelay: '0.1s' }}>
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="text-2xl">💪</span>
                  Skills & Expertise
                </h2>
                
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Add Your Skills
                  </label>
                  <div className="flex gap-3 mb-4">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                      placeholder="e.g., Python, React, Machine Learning"
                      className="input-field flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => addSkill()}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
                    >
                      Add
                    </button>
                  </div>

                  {/* Suggested Skills */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-slate-600 mb-2">Quick Add:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedSkills.filter(s => !formData.skills.includes(s)).slice(0, 6).map((skill, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => addSkill(skill)}
                          className="px-3 py-1 bg-white text-indigo-600 border-2 border-indigo-200 rounded-lg text-sm font-semibold hover:bg-indigo-50 hover:border-indigo-300 transition-all"
                        >
                          + {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-xl font-semibold group hover:from-indigo-200 hover:to-purple-200 transition-all"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="w-5 h-5 flex items-center justify-center rounded-full bg-indigo-200 text-indigo-700 hover:bg-indigo-300 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {formData.skills.length === 0 && (
                    <p className="text-slate-500 italic">No skills added yet. Start by adding your top skills!</p>
                  )}
                </div>
              </div>

              {/* Interests */}
              <div className="glass rounded-2xl p-8 animate-scale-in" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  Project Interests
                </h2>
                
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    What Projects Interest You?
                  </label>
                  <div className="flex gap-3 mb-4">
                    <input
                      type="text"
                      value={interestInput}
                      onChange={(e) => setInterestInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
                      placeholder="e.g., AI, Web Development, Mobile Apps"
                      className="input-field flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => addInterest()}
                      className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
                    >
                      Add
                    </button>
                  </div>

                  {/* Suggested Interests */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-slate-600 mb-2">Popular Interests:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedInterests.filter(i => !formData.interests.includes(i)).slice(0, 6).map((interest, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => addInterest(interest)}
                          className="px-3 py-1 bg-white text-purple-600 border-2 border-purple-200 rounded-lg text-sm font-semibold hover:bg-purple-50 hover:border-purple-300 transition-all"
                        >
                          + {interest}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {formData.interests.map((interest, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-xl font-semibold group hover:from-purple-200 hover:to-pink-200 transition-all"
                    >
                      {interest}
                      <button
                        type="button"
                        onClick={() => removeInterest(interest)}
                        className="w-5 h-5 flex items-center justify-center rounded-full bg-purple-200 text-purple-700 hover:bg-purple-300 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {formData.interests.length === 0 && (
                    <p className="text-slate-500 italic">No interests added yet. Let others know what you're passionate about!</p>
                  )}
                </div>
              </div>

              {/* Social Links */}
              <div className="glass rounded-2xl p-8 animate-scale-in" style={{ animationDelay: '0.3s' }}>
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="text-2xl">🔗</span>
                  Social Links <span className="text-sm font-normal text-slate-500">(Optional)</span>
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub Profile
                    </label>
                    <input
                      type="url"
                      name="github"
                      value={formData.github}
                      onChange={handleChange}
                      placeholder="https://github.com/yourusername"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      LinkedIn Profile
                    </label>
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourusername"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      Portfolio Website
                    </label>
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      placeholder="https://yourportfolio.com"
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 animate-scale-in" style={{ animationDelay: '0.4s' }}>
                <button
                  type="button"
                  className="flex-1 px-6 py-4 bg-white text-slate-700 border-2 border-slate-300 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all duration-300 hover:shadow-md"
                >
                  Save as Draft
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg transition-all duration-300 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 hover:shadow-xl hover:scale-105 active:scale-95"
                >
                  Complete Profile 🎉
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile