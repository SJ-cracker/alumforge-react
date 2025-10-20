import { Calendar, MapPin, Clock } from 'lucide-react'

export default function Events() {
  const events = [
    {
      id: 1,
      title: 'Tech Career Fair 2024',
      date: 'October 15, 2024',
      time: '10:00 AM - 4:00 PM',
      location: 'Main Campus Auditorium',
      description: 'Connect with top tech companies and explore career opportunities.'
    },
    {
      id: 2,
      title: 'Alumni Networking Mixer',
      date: 'November 2, 2024',
      time: '6:00 PM - 9:00 PM',
      location: 'University Club',
      description: 'Network with successful alumni and build professional connections.'
    },
    {
      id: 3,
      title: 'Industry Insights Workshop',
      date: 'November 20, 2024',
      time: '2:00 PM - 5:00 PM',
      location: 'Engineering Building',
      description: 'Learn about current industry trends and future opportunities.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Upcoming Events</h1>
          <p className="text-lg text-slate-600">
            Join our community events and connect with alumni and industry professionals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{event.title}</h3>
              <p className="text-slate-600 mb-4">{event.description}</p>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{event.location}</span>
                </div>
              </div>
              
              <button className="w-full mt-4 bg-[#1173d4] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#0f63b6] transition">
                Register Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
