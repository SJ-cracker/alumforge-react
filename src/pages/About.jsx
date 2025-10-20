import { Users, Target, Shield, Award } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">About AlumForge</h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Connecting the next generation of innovators with successful alumni to create meaningful mentorship relationships and career opportunities.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              AlumForge bridges the gap between current students and accomplished graduates, 
              fostering a community where knowledge, experience, and opportunities flow freely. 
              We believe in the power of mentorship to transform careers and lives.
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">
              To create the world's most connected alumni network, where every student has 
              access to guidance, every graduate can give back, and every connection 
              leads to new possibilities.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-[#1173d4]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Community</h3>
            <p className="text-slate-600 text-sm">
              Building strong connections between students and alumni
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-[#1173d4]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Mentorship</h3>
            <p className="text-slate-600 text-sm">
              Providing guidance and support for career development
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#1173d4]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Privacy</h3>
            <p className="text-slate-600 text-sm">
              Ensuring data protection and user privacy
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-[#1173d4]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Excellence</h3>
            <p className="text-slate-600 text-sm">
              Maintaining high standards in all our interactions
            </p>
          </div>
        </div>
        
        <div className="bg-slate-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Story</h2>
          <p className="text-slate-600 leading-relaxed">
            Founded in 2024, AlumForge was born from the recognition that students need more than 
            just academic knowledge to succeed in their careers. Our platform connects the dots 
            between classroom learning and real-world application, creating a bridge that helps 
            students navigate their professional journeys with confidence.
          </p>
        </div>
      </div>
    </div>
  )
}
