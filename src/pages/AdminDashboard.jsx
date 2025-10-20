import {
  LayoutDashboard,
  Users,
  Calendar,
  BarChart3,
  Shield,
  Plus,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  TrendingUp
} from 'lucide-react'

export default function AdminDashboard() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1">
          {/* Sidebar */}
          <div className="flex h-full min-h-[700px] flex-col justify-between bg-white p-4 w-72 border-r border-gray-200">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col px-2">
                <h1 className="text-gray-900 text-lg font-bold">AlumForge</h1>
                <p className="text-gray-500 text-sm">Admin View</p>
              </div>
              <div className="flex flex-col gap-2">
                <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary-50 text-primary-600" href="#">
                  <LayoutDashboard className="w-5 h-5" />
                  <p className="text-sm font-semibold">Dashboard</p>
                </a>
                <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100" href="#">
                  <Users className="w-5 h-5" />
                  <p className="text-sm font-medium">Alumni Data</p>
                </a>
                <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100" href="#">
                  <Calendar className="w-5 h-5" />
                  <p className="text-sm font-medium">Events</p>
                </a>
                <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100" href="#">
                  <BarChart3 className="w-5 h-5" />
                  <p className="text-sm font-medium">Analytics</p>
                </a>
                <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100" href="/consent">
                  <Shield className="w-5 h-5" />
                  <p className="text-sm font-medium">Consent</p>
                </a>
              </div>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="layout-content-container flex flex-col flex-1 p-8">
            <div className="flex flex-col gap-2 mb-8">
              <h1 className="text-gray-900 text-4xl font-bold">Dashboard</h1>
              <p className="text-gray-500 text-base">Overview of alumni engagement and data management</p>
            </div>
            
            <div className="flex flex-col gap-y-8">
              {/* Quick Actions */}
              <div>
                <h2 className="text-gray-800 text-xl font-bold leading-tight tracking-[-0.015em] mb-4">
                  Quick Actions
                </h2>
                <div className="flex gap-4">
                  <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary-600 text-white text-sm font-semibold shadow-sm hover:bg-primary-700">
                    <Plus className="w-4 h-4" />
                    <span>Add Alumni Data</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white text-gray-800 text-sm font-semibold border border-gray-300 shadow-sm hover:bg-gray-100">
                    <CalendarIcon className="w-4 h-4" />
                    <span>Create Event</span>
                  </button>
                </div>
              </div>
              
              {/* Alumni Data Summary */}
              <div>
                <h2 className="text-gray-800 text-xl font-bold leading-tight tracking-[-0.015em] mb-4">
                  Alumni Data Summary
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="flex flex-col gap-2 rounded-lg p-6 bg-white border border-gray-200">
                    <p className="text-gray-600 text-base font-medium">Total Alumni</p>
                    <p className="text-gray-900 text-3xl font-bold">1,250</p>
                  </div>
                  <div className="flex flex-col gap-2 rounded-lg p-6 bg-white border border-gray-200">
                    <p className="text-gray-600 text-base font-medium">Active Alumni</p>
                    <p className="text-gray-900 text-3xl font-bold">850</p>
                  </div>
                  <div className="flex flex-col gap-2 rounded-lg p-6 bg-white border border-gray-200">
                    <p className="text-gray-600 text-base font-medium">Alumni with Placements</p>
                    <p className="text-gray-900 text-3xl font-bold">600</p>
                  </div>
                </div>
              </div>
              
              {/* Calendar and Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <h2 className="text-gray-800 text-xl font-bold leading-tight tracking-[-0.015em] mb-4">
                    Upcoming Events
                  </h2>
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <button className="flex items-center justify-center size-8 rounded-full hover:bg-gray-100 text-gray-600">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <p className="text-gray-800 text-base font-semibold">October 2024</p>
                      <button className="flex items-center justify-center size-8 rounded-full hover:bg-gray-100 text-gray-600">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-y-2 text-center">
                      <p className="text-gray-500 text-xs font-bold">S</p>
                      <p className="text-gray-500 text-xs font-bold">M</p>
                      <p className="text-gray-500 text-xs font-bold">T</p>
                      <p className="text-gray-500 text-xs font-bold">W</p>
                      <p className="text-gray-500 text-xs font-bold">T</p>
                      <p className="text-gray-500 text-xs font-bold">F</p>
                      <p className="text-gray-500 text-xs font-bold">S</p>
                      <div className="col-start-4"></div>
                      {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                        <button
                          key={day}
                          className={`text-gray-800 text-sm font-medium h-9 w-9 mx-auto flex items-center justify-center rounded-full hover:bg-gray-100 ${
                            day === 5 ? 'text-white bg-primary-600' : ''
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-2">
                  <h2 className="text-gray-800 text-xl font-bold leading-tight tracking-[-0.015em] mb-4">
                    Engagement Analytics
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-4 rounded-lg border border-gray-200 p-6 bg-white">
                      <div>
                        <p className="text-gray-600 text-base font-medium">Event Attendance</p>
                        <p className="text-gray-900 text-3xl font-bold">250</p>
                        <div className="flex items-center gap-1">
                          <p className="text-gray-500 text-sm">Last Month</p>
                          <p className="text-green-600 text-sm font-medium flex items-center">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            +15%
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 items-end h-36">
                        <div className="bg-primary-100 rounded-t-md" style={{ height: '60%' }}></div>
                        <div className="bg-primary-100 rounded-t-md" style={{ height: '80%' }}></div>
                        <div className="bg-primary-100 rounded-t-md" style={{ height: '90%' }}></div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <p className="text-gray-500 text-xs font-medium">Event 1</p>
                        <p className="text-gray-500 text-xs font-medium">Event 2</p>
                        <p className="text-gray-500 text-xs font-medium">Event 3</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-4 rounded-lg border border-gray-200 p-6 bg-white">
                      <div>
                        <p className="text-gray-600 text-base font-medium">Alumni Interactions</p>
                        <p className="text-gray-900 text-3xl font-bold">1,500</p>
                        <div className="flex items-center gap-1">
                          <p className="text-gray-500 text-sm">Last 3 Months</p>
                          <p className="text-green-600 text-sm font-medium flex items-center">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            +20%
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col flex-1 justify-end h-36">
                        <svg fill="none" height="100%" preserveAspectRatio="none" viewBox="0 0 472 150" width="100%" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25" stroke="var(--primary-600)" strokeLinecap="round" strokeWidth="3"></path>
                          <path d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V150H0V109Z" fill="url(#paint0_linear_chart)"></path>
                          <defs>
                            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_chart" x1="236" x2="236" y1="1" y2="150">
                              <stop stopColor="var(--primary-200)"></stop>
                              <stop offset="1" stopColor="var(--primary-50)" stopOpacity="0"></stop>
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                      <div className="flex justify-around">
                        <p className="text-gray-500 text-xs font-medium">Week 1</p>
                        <p className="text-gray-500 text-xs font-medium">Week 2</p>
                        <p className="text-gray-500 text-xs font-medium">Week 3</p>
                        <p className="text-gray-500 text-xs font-medium">Week 4</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Consent Tracking */}
              <div>
                <h2 className="text-gray-800 text-xl font-bold leading-tight tracking-[-0.015em] mb-4">
                  Consent Tracking
                </h2>
                <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Alumni Name</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Consent Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        { name: 'Ethan Harper', email: 'ethan.harper@email.com', status: 'Opted In', statusClass: 'bg-green-100 text-green-800' },
                        { name: 'Olivia Bennett', email: 'olivia.bennett@email.com', status: 'Opted Out', statusClass: 'bg-red-100 text-red-800' },
                        { name: 'Noah Carter', email: 'noah.carter@email.com', status: 'Opted In', statusClass: 'bg-green-100 text-green-800' },
                        { name: 'Ava Sullivan', email: 'ava.sullivan@email.com', status: 'Opted In', statusClass: 'bg-green-100 text-green-800' },
                        { name: 'Liam Foster', email: 'liam.foster@email.com', status: 'Opted Out', statusClass: 'bg-red-100 text-red-800' }
                      ].map((alumni, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{alumni.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{alumni.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${alumni.statusClass}`}>
                              {alumni.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
