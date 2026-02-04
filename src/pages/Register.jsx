import { useState } from 'react'
import { Link } from 'react-router-dom'

function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'Student',
    university: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Registration Data:', formData)
    // Backend integration will go here
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-block mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto transform hover:scale-110 hover:rotate-6 transition-all duration-300">
              <span className="text-white font-bold text-3xl">U</span>
            </div>
          </div>
          <h1 className="text-4xl font-display font-bold gradient-text mb-2">
            Create Account
          </h1>
          <p className="text-slate-600 font-medium">
            Join the university collaboration platform
          </p>
        </div>

        {/* Form Card */}
        <div className="glass rounded-2xl p-8 animate-scale-in">
          <form onSubmit={handleSubmit} className="space-y-5">
                {/* UserName*/}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                User Name
              </label>
              <input
                type="text"
                name="username"
                className="input-field"
                placeholder="Enter username"
              />
            </div>
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="studentId@charusat.edu.in"
                className="input-field"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="input-field"
              />
            </div>
        


            {/* Role Selection
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                I am a
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'Student' })}
                  className={`px-4 py-3 rounded-xl font-semibold border-2 transition-all duration-300 ${
                    formData.role === 'Student'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg scale-105'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'Admin' })}
                  className={`px-4 py-3 rounded-xl font-semibold border-2 transition-all duration-300 ${
                    formData.role === 'Admin'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg scale-105'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
                  }`}
                >
                  Admin
                </button>
              </div>
            </div> */}

            {/* University
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                University
              </label>
              <select
                name="university"
                value={formData.university}
                onChange={handleChange}
                required
                className="input-field"
              >
                <option value="">Select your university</option>
                <option value="MIT">Massachusetts Institute of Technology</option>
                <option value="Stanford">Stanford University</option>
                <option value="Harvard">Harvard University</option>
                <option value="Berkeley">UC Berkeley</option>
                <option value="Oxford">University of Oxford</option>
                <option value="Cambridge">University of Cambridge</option>
                <option value="IIT Delhi">IIT Delhi</option>
                <option value="IIT Bombay">IIT Bombay</option>
                <option value="Other">Other</option>
              </select>
            </div> */}


            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-primary mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105"
            >
              Create Account
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-slate-600 mt-6">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
