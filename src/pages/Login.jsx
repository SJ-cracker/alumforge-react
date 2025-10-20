import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { AlertCircle } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    if (user) {
      // Redirect based on user role
      switch (user.role) {
        case 'student':
          navigate('/studentdashboard')
          break
        case 'alumni':
          navigate('/alumnidashboard')
          break
        case 'admin':
          navigate('/admindashboard')
          break
        default:
          navigate('/')
      }
    }
  }, [user, navigate])

  useEffect(() => {
    if (searchParams.get('error')) {
      setError('Invalid credentials. Your email or password is incorrect. Please try again.')
    }
  }, [searchParams])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)
      if (result.success) {
        // Navigation will be handled by useEffect
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError('An error occurred during login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <main className="flex flex-1 justify-center py-16 bg-gray-50">
          <div className="w-full max-w-lg space-y-12">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tighter text-[var(--text-primary)]">
                Welcome to Alumni Connect
              </h1>
              <p className="mt-4 text-lg text-[var(--text-secondary)]">
                Connect with successful alumni, explore career paths, and get inspired. Your data privacy is our priority.
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4 rounded-lg bg-[var(--secondary-color)] p-2">
                <button className="rounded-md py-2.5 text-sm font-semibold text-white bg-[var(--primary-color)]">
                  User / Admin
                </button>
                <button 
                  onClick={() => navigate('/alumniregistration')}
                  className="rounded-md py-2.5 text-sm font-semibold text-[var(--text-secondary)] hover:bg-gray-200"
                >
                  Alumni Registration
                </button>
              </div>
              
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                {error && (
                  <div className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-left flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-700" />
                    <div>
                      <span className="font-semibold text-red-700">Invalid credentials.</span>
                      <div className="text-sm text-red-600">{error}</div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-[var(--text-primary)]" htmlFor="student-email">
                        College Email
                      </label>
                      <input
                        className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)] sm:text-sm h-12 px-4"
                        id="student-email"
                        name="email"
                        placeholder="you@college.edu"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-primary)]" htmlFor="student-password">
                        Password
                      </label>
                      <input
                        className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-[var(--primary-color)] focus:ring-[var(--primary-color)] sm:text-sm h-12 px-4"
                        id="student-password"
                        name="password"
                        placeholder="••••••••"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-lg bg-[var(--primary-color)] py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
                    >
                      {loading ? 'Logging in...' : 'Login'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/quicklogin')}
                      className="w-full rounded-lg bg-gray-200 text-[var(--text-primary)] py-3 text-sm font-bold mt-2 hover:bg-gray-300"
                    >
                      Quick Login (Guest)
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
