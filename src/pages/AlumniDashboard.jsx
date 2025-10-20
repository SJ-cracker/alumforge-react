import { LogOut } from 'lucide-react'

export default function AlumniDashboard() {
  return (
    <div className="bg-gray-100 flex flex-col items-center min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-slate-200 px-10 py-4 bg-white w-full">
        <div className="flex items-center gap-4 text-slate-800">
          <div className="size-8 text-[#1173d4]">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
            </svg>
          </div>
          <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-[-0.015em]">AlumForge</h2>
        </div>
        <div className="flex flex-1 justify-end items-center gap-8">
          <div className="hidden md:flex items-center gap-8"></div>
          <div className="flex gap-2">
            <button 
              onClick={() => window.location.href = '/login'}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#1173d4] text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 hover:bg-[#0f63b6]"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span className="truncate">Logout</span>
            </button>
          </div>
        </div>
      </header>
      
      {/* Dashboard Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-xl mt-24">
        <h2 className="text-2xl font-bold mb-4 text-center text-[#1173d4]">Welcome, Alumni!</h2>
        <p className="text-center text-[var(--text-secondary)] mb-6">
          Thank you for staying connected with TechVista University.<br />
          Here you can share your journey, inspire students, and explore exclusive alumni opportunities.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Summary */}
          <div className="bg-[var(--secondary-color)] rounded-lg p-4 flex flex-col items-center">
            <div className="rounded-full bg-[#1173d4] text-white w-16 h-16 flex items-center justify-center text-3xl font-bold mb-2">
              A
            </div>
            <div className="text-center">
              <div className="font-semibold text-[var(--text-primary)]">Your Name</div>
              <div className="text-sm text-[var(--text-secondary)]">Graduation Year: 2022</div>
              <div className="text-sm text-[var(--text-secondary)]">Senior Engineer, TechCorp</div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="flex flex-col gap-4 justify-center">
            <button className="rounded-lg bg-[#1173d4] text-white py-2 font-semibold hover:bg-blue-700 transition">
              Share Your Story
            </button>
            <button className="rounded-lg bg-gray-200 text-[#1173d4] py-2 font-semibold hover:bg-blue-100 transition">
              Mentor Students
            </button>
            <button className="rounded-lg bg-gray-200 text-[#1173d4] py-2 font-semibold hover:bg-blue-100 transition">
              View Alumni Events
            </button>
          </div>
        </div>
        
        <div className="mt-8 bg-[var(--secondary-color)] rounded-lg p-4">
          <h3 className="font-bold text-[var(--primary-color)] mb-2">Latest Alumni News</h3>
          <ul className="list-disc pl-5 text-[var(--text-secondary)] text-sm">
            <li>Annual Alumni Meet – 15th Oct 2025</li>
            <li>Webinar: Career Growth – 1st Nov 2025</li>
            <li>Mentorship Week – 10th Dec 2025</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
