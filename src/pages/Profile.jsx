import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, Mail, MapPin, Calendar, Briefcase } from 'lucide-react'

export default function Profile() {
  const [searchParams] = useSearchParams()
  const profileId = searchParams.get('id')
  
  // Mock profile data - in a real app, this would come from an API
  const profileData = {
    ethan: {
      name: 'Ethan Carter',
      title: 'Software Engineer',
      company: 'Innovatech',
      location: 'San Francisco, CA',
      graduationYear: 2022,
      bio: 'Passionate about building scalable software solutions and mentoring the next generation of developers.',
      achievements: [
        'Led development of award-winning mobile application',
        'Mentored 15+ junior developers',
        'Published 3 technical articles'
      ],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMhHNr2FoOVqJWorUAAtgfqb9mBPr5EEjYDFRsxHZIsGPhWYd-_Y5q-VBxF_SG8CJokZyfqHtmHXaz5qWH1CuQx1Q2Xi5PD95L4SKAOXDWSFM22M-rAs3VyrkBefbowQUmDHbrLhetvzkxrfLv3AIMWB4TJZrwqmjhig1rUoSA-hC7t3UAMijqOU3iJoWNfAgX3wQf3ajElbQKbYGoONBXqwRjbaFM1R9MOdm5Se-z8AtY20itBI0XnD_LDaBpj2iMHXkNqU4QLg'
    },
    sophia: {
      name: 'Sophia Bennett',
      title: 'Lead Designer',
      company: 'DesignCraft',
      location: 'New York, NY',
      graduationYear: 2021,
      bio: 'Creative designer focused on user experience and visual storytelling in digital products.',
      achievements: [
        'Designed UI for 50+ successful products',
        'Won Design Excellence Award 2023',
        'Speaker at 5 design conferences'
      ],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALXeD05OJEhBcetlnQyDpEDvXyP4CA2PqG1i07GOee9ZtJqNExhVDvhS7EBjzIYj25XNn8iScXkslbKkHCAqG9juo109ocHOI5ebTqaHvR9BfQHXD2gtr95MHLD1l-dWhmZ6oU0QYxgS7fogwL9-AMPRhRd4xBoLM-0c_0uzVs3O4D_FcPYO7OXDlm0YACJjuDk-Aw22dytt17mQxB_8pOCEyk863jnOPb5aEXdPBNpA12exPA4NM_x6Z3wTxkMH4OJEzkIKPGak'
    },
    oliver: {
      name: 'Oliver Hayes',
      title: 'Founder & CEO',
      company: 'GreenTech Solutions',
      location: 'Austin, TX',
      graduationYear: 2020,
      bio: 'Entrepreneur building sustainable technology solutions for a better future.',
      achievements: [
        'Founded successful green tech startup',
        'Raised $2M in Series A funding',
        'Featured in TechCrunch and Forbes'
      ],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMhHNr2FoOVqJWorUAAtgfqb9mBPr5EEjYDFRsxHZIsGPhWYd-_Y5q-VBxF_SG8CJokZyfqHtmHXaz5qWH1CuQx1Q2Xi5PD95L4SKAOXDWSFM22M-rAs3VyrkBefbowQUmDHbrLhetvzkxrfLv3AIMWB4TJZrwqmjhig1rUoSA-hC7t3UAMijqOU3iJoWNfAgX3wQf3ajElbQKbYGoONBXqwRjbaFM1R9MOdm5Se-z8AtY20itBI0XnD_LDaBpj2iMHXkNqU4QLg'
    }
  }
  
  const profile = profileData[profileId] || profileData.ethan

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-[#1173d4] hover:text-[#0f63b6] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Alumni
        </button>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1173d4] to-[#0f63b6] p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div
                className="w-32 h-32 rounded-full bg-cover bg-center border-4 border-white"
                style={{ backgroundImage: `url("${profile.image}")` }}
              />
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>
                <p className="text-xl mb-2">{profile.title}</p>
                <p className="text-lg opacity-90">{profile.company}</p>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Main Info */}
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">About</h2>
                <p className="text-slate-600 leading-relaxed mb-6">{profile.bio}</p>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4">Key Achievements</h3>
                <ul className="space-y-2">
                  {profile.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#1173d4] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-slate-600">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Sidebar */}
              <div className="space-y-6">
                <div className="bg-slate-50 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Contact Info</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-[#1173d4]" />
                      <span className="text-slate-600">alumni@techvista.edu</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-[#1173d4]" />
                      <span className="text-slate-600">{profile.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-[#1173d4]" />
                      <span className="text-slate-600">Class of {profile.graduationYear}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-5 h-5 text-[#1173d4]" />
                      <span className="text-slate-600">{profile.company}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-50 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Connect</h3>
                  <button className="w-full bg-[#1173d4] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#0f63b6] transition">
                    Send Message
                  </button>
                  <button className="w-full mt-2 bg-white text-[#1173d4] border border-[#1173d4] py-2 px-4 rounded-lg font-semibold hover:bg-blue-50 transition">
                    Request Mentorship
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
