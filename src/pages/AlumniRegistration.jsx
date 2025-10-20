import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, Upload } from 'lucide-react'

export default function AlumniRegistration() {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    jobtitle: '',
    gradyear: '',
    consent: '',
    share: false
  })
  const [resumeUploaded, setResumeUploaded] = useState(false)
  const [coverUploaded, setCoverUploaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleFileUpload = (type) => {
    if (type === 'resume') {
      setResumeUploaded(true)
    } else {
      setCoverUploaded(true)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/alumniregistration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        navigate('/thankyou')
      } else {
        console.error('Registration failed')
      }
    } catch (error) {
      console.error('Registration error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-slate-200 px-10 py-4">
        <div className="flex items-center gap-4 text-slate-800">
          <img src="/src/assets/logo.ico" alt="Logo" className="size-8" />
          <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-[-0.015em]">AlumForge</h2>
        </div>
        <div className="flex flex-1 justify-end items-center gap-8">
          <div className="hidden md:flex items-center gap-8"></div>
          <div className="flex gap-2"></div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-16 flex gap-10">
        {/* Left: Program Details */}
        <section className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Apply for Alumni Registration</h1>
          <p className="text-slate-700 mb-6">
            Join our alumni network and guide the next generation. Share your expertise and help students navigate their career paths.
          </p>
          
          <h2 className="text-xl font-bold text-slate-900 mb-3">Program Details</h2>
          <p className="text-slate-700 mb-6">
            The Alumni Registration Program connects experienced graduates with current students seeking guidance in their academic and professional journeys. Alumni provide support through regular meetings, career advice, industry insights, and personal growth. This program aims to foster a supportive community and empower students to achieve their goals.
          </p>
          
          <h2 className="text-xl font-bold text-slate-900 mb-3">Eligibility Criteria</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#1173d4] mt-0.5" />
              <span className="text-slate-700">Minimum of 2 years of professional experience in a relevant field.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#1173d4] mt-0.5" />
              <span className="text-slate-700">Demonstrated leadership or mentorship experience.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-[#1173d4] mt-0.5" />
              <span className="text-slate-700">Commitment to participating in alumni activities.</span>
            </li>
          </ul>
        </section>
        
        {/* Right: Registration Form */}
        <section className="w-[420px] bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-bold mb-4">Application Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-slate-800 font-semibold mb-1">Full Name</label>
              <input
                name="fullname"
                type="text"
                required
                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-base focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]"
                placeholder="Enter your full name"
                value={formData.fullname}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-slate-800 font-semibold mb-1">Email Address</label>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-base focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="mb-4 flex gap-4">
              <div className="flex-1">
                <label className="block text-slate-800 font-semibold mb-1">Current Profession</label>
                <input
                  name="jobtitle"
                  type="text"
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-2 text-base focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]"
                  placeholder="e.g., Software Engineer"
                  value={formData.jobtitle}
                  onChange={handleInputChange}
                />
              </div>
              <div className="w-32">
                <label className="block text-slate-800 font-semibold mb-1">Years of Experience</label>
                <input
                  name="gradyear"
                  type="number"
                  min="0"
                  required
                  className="w-full rounded-lg border border-gray-200 px-4 py-2 text-base focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]"
                  placeholder="e.g., 5"
                  value={formData.gradyear}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-slate-800 font-semibold mb-1">Mentorship Approach</label>
              <textarea
                name="consent"
                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-base focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]"
                rows="3"
                placeholder="Briefly describe your mentorship approach and what you hope to achieve..."
                value={formData.consent}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-slate-800 font-semibold mb-1">Upload Documents</label>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-slate-700 text-sm">Resume</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="resume-upload"
                    onChange={() => handleFileUpload('resume')}
                  />
                  <label
                    htmlFor="resume-upload"
                    className="bg-gray-100 px-3 py-1 rounded-lg border border-gray-300 cursor-pointer text-[#1173d4] font-semibold hover:bg-[#1173d4] hover:text-white transition flex items-center gap-1"
                  >
                    <Upload className="w-4 h-4" />
                    Upload
                  </label>
                  {resumeUploaded && (
                    <span className="ml-2 text-green-600 text-xs flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Upload successful
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-700 text-sm">Cover Letter (Optional)</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="cover-upload"
                    onChange={() => handleFileUpload('cover')}
                  />
                  <label
                    htmlFor="cover-upload"
                    className="bg-gray-100 px-3 py-1 rounded-lg border border-gray-300 cursor-pointer text-[#1173d4] font-semibold hover:bg-[#1173d4] hover:text-white transition flex items-center gap-1"
                  >
                    <Upload className="w-4 h-4" />
                    Upload
                  </label>
                  {coverUploaded && (
                    <span className="ml-2 text-green-600 text-xs flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Upload successful
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="share"
                  checked={formData.share}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-[#1173d4] shadow-sm focus:ring-[#1173d4]"
                />
                <span className="text-slate-700">I consent to share my details with the alumni community.</span>
              </label>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 rounded-lg bg-[#1173d4] text-white px-4 py-2 font-semibold hover:bg-[#0f63b6] transition disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}
