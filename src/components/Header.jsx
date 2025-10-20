import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LogOut, User } from 'lucide-react'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-slate-200 px-10 py-4">
      <div className="flex items-center gap-4 text-slate-800">
        <img src="/src/assets/logo.ico" alt="Logo" className="size-8" />
        <Link to="/" className="text-slate-900 text-xl font-bold leading-tight tracking-[-0.015em]">
          AlumForge
        </Link>
      </div>
      <div className="flex flex-1 justify-end items-center gap-8">
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-[#1173d4] bg-blue-100 rounded px-2 text-base font-medium leading-normal">
            Home
          </Link>
          <Link to="/about" className="text-slate-600 text-base font-medium leading-normal">
            About
          </Link>
          <Link to="/alumni" className="text-slate-600 text-base font-medium leading-normal">
            Alumni
          </Link>
        </div>
        <div className="flex gap-2">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-slate-600 text-sm">
                Welcome, {user.first_name || user.name || 'User'}
              </span>
              <button
                onClick={handleLogout}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#1173d4] text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 hover:bg-[#0f63b6]"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="truncate">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#1173d4] text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 hover:bg-[#0f63b6]"
            >
              <User className="w-4 h-4 mr-2" />
              <span className="truncate">Login / Signup</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
