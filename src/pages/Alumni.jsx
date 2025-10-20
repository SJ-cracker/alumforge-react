import { Search, Filter, User } from 'lucide-react'
import { useState } from 'react'

export default function Alumni() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('all')
  
  const alumni = [
    {
      id: 1,
      name: 'Ethan Carter',
      title: 'Software Engineer',
      company: 'Innovatech',
      industry: 'Technology',
      graduationYear: 2022,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMhHNr2FoOVqJWorUAAtgfqb9mBPr5EEjYDFRsxHZIsGPhWYd-_Y5q-VBxF_SG8CJokZyfqHtmHXaz5qWH1CuQx1Q2Xi5PD95L4SKAOXDWSFM22M-rAs3VyrkBefbowQUmDHbrLhetvzkxrfLv3AIMWB4TJZrwqmjhig1rUoSA-hC7t3UAMijqOU3iJoWNfAgX3wQf3ajElbQKbYGoONBXqwRjbaFM1R9MOdm5Se-z8AtY20itBI0XnD_LDaBpj2iMHXkNqU4QLg'
    },
    {
      id: 2,
      name: 'Sophia Bennett',
      title: 'Lead Designer',
      company: 'DesignCraft',
      industry: 'Design',
      graduationYear: 2021,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALXeD05OJEhBcetlnQyDpEDvXyP4CA2PqG1i07GOee9ZtJqNExhVDvhS7EBjzIYj25XNn8iScXkslbKkHCAqG9juo109ocHOI5ebTqaHvR9BfQHXD2gtr95MHLD1l-dWhmZ6oU0QYxgS7fogwL9-AMPRhRd4xBoLM-0c_0uzVs3O4D_FcPYO7OXDlm0YACJjuDk-Aw22dytt17mQxB_8pOCEyk863jnOPb5aEXdPBNpA12exPA4NM_x6Z3wTxkMH4OJEzkIKPGak'
    },
    {
      id: 3,
      name: 'Oliver Hayes',
      title: 'Founder & CEO',
      company: 'GreenTech Solutions',
      industry: 'Entrepreneurship',
      graduationYear: 2020,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMhHNr2FoOVqJWorUAAtgfqb9mBPr5EEjYDFRsxHZIsGPhWYd-_Y5q-VBxF_SG8CJokZyfqHtmHXaz5qWH1CuQx1Q2Xi5PD95L4SKAOXDWSFM22M-rAs3VyrkBefbowQUmDHbrLhetvzkxrfLv3AIMWB4TJZrwqmjhig1rUoSA-hC7t3UAMijqOU3iJoWNfAgX3wQf3ajElbQKbYGoONBXqwRjbaFM1R9MOdm5Se-z8AtY20itBI0XnD_LDaBpj2iMHXkNqU4QLg'
    }
  ]

  const industries = ['all', 'Technology', 'Design', 'Entrepreneurship', 'Engineering', 'Finance']

  const filteredAlumni = alumni.filter(alumnus => {
    const matchesSearch = alumnus.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumnus.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumnus.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesIndustry = selectedIndustry === 'all' || alumnus.industry === selectedIndustry
    return matchesSearch && matchesIndustry
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Alumni Network</h1>
          <p className="text-lg text-slate-600">
            Discover successful graduates who are making an impact in their fields.
          </p>
        </div>
        
        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search alumni by name, title, or company..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                className="border border-gray-200 rounded-lg px-3 py-2 focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]"
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
              >
                {industries.map(industry => (
                  <option key={industry} value={industry}>
                    {industry === 'all' ? 'All Industries' : industry}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        {/* Alumni Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAlumni.map((alumnus) => (
            <div key={alumnus.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url("${alumnus.image}")` }}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-1">{alumnus.name}</h3>
                <p className="text-[#1173d4] font-semibold mb-1">{alumnus.title}</p>
                <p className="text-slate-600 text-sm mb-2">{alumnus.company}</p>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>{alumnus.industry}</span>
                  <span>Class of {alumnus.graduationYear}</span>
                </div>
                <button className="w-full mt-4 bg-[#1173d4] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#0f63b6] transition">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredAlumni.length === 0 && (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No alumni found</h3>
            <p className="text-slate-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
