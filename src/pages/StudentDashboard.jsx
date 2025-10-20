import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, MessageCircle, User } from 'lucide-react'

export default function StudentDashboard() {
  const [searchParams] = useSearchParams()
  const [username, setUsername] = useState('Guest')
  const [searchTerm, setSearchTerm] = useState('')
  const [showMessages, setShowMessages] = useState(false)

  useEffect(() => {
    // Get username from URL params or localStorage
    const nameFromUrl = searchParams.get('name')
    if (nameFromUrl) {
      localStorage.setItem('username', nameFromUrl)
      setUsername(nameFromUrl)
    } else {
      const storedUsername = localStorage.getItem('username')
      if (storedUsername) {
        setUsername(storedUsername)
      }
    }
  }, [searchParams])

  const featuredAlumni = [
    {
      id: 'ethan',
      name: 'Ethan Carter',
      title: 'Software Engineer at Innovatech',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMhHNr2FoOVqJWorUAAtgfqb9mBPr5EEjYDFRsxHZIsGPhWYd-_Y5q-VBxF_SG8CJokZyfqHtmHXaz5qWH1CuQx1Q2Xi5PD95L4SKAOXDWSFM22M-rAs3VyrkBefbowQUmDHbrLhetvzkxrfLv3AIMWB4TJZrwqmjhig1rUoSA-hC7t3UAMijqOU3iJoWNfAgX3wQf3ajElbQKbYGoONBXqwRjbaFM1R9MOdm5Se-z8AtY20itBI0XnD_LDaBpj2iMHXkNqU4QLg'
    },
    {
      id: 'sophia',
      name: 'Sophia Bennett',
      title: 'Lead Designer at DesignCraft',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALXeD05OJEhBcetlnQyDpEDvXyP4CA2PqG1i07GOee9ZtJqNExhVDvhS7EBjzIYj25XNn8iScXkslbKkHCAqG9juo109ocHOI5ebTqaHvR9BfQHXD2gtr95MHLD1l-dWhmZ6oU0QYxgS7fogwL9-AMPRhRd4xBoLM-0c_0uzVs3O4D_FcPYO7OXDlm0YACJjuDk-Aw22dytt17mQxB_8pOCEyk863jnOPb5aEXdPBNpA12exPA4NM_x6Z3wTxkMH4OJEzkIKPGak'
    },
    {
      id: 'oliver',
      name: 'Oliver Hayes',
      title: 'Founder of GreenTech Solutions',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJMhHNr2FoOVqJWorUAAtgfqb9mBPr5EEjYDFRsxHZIsGPhWYd-_Y5q-VBxF_SG8CJokZyfqHtmHXaz5qWH1CuQx1Q2Xi5PD95L4SKAOXDWSFM22M-rAs3VyrkBefbowQUmDHbrLhetvzkxrfLv3AIMWB4TJZrwqmjhig1rUoSA-hC7t3UAMijqOU3iJoWNfAgX3wQf3ajElbQKbYGoONBXqwRjbaFM1R9MOdm5Se-z8AtY20itBI0XnD_LDaBpj2iMHXkNqU4QLg'
    }
  ]

  const inspirationStories = [
    { title: 'From Campus to Corporate', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7NDXF1cM-1SaAVKq-oV2olgMdk_zIsIhvSjyc2u9wjjhKdWM598CYqa7QrSKGCU3CJlrNMwWqKHRc4eY8NbCbhZYZVAG5JYSfAvjHpyyztBuVhSIAUaeWhtK5QVppfm-oT0ajHyiG8KEK8f0jH7oBJNNAUC99t-qmYd0VXk1d6bEXjUqfc_WC4wA368PfmArbDrghwnTj6EiD8aQkticCv2FN59bHCp6oPfD5aGFncmIB634zNReY9vLDWcdszNQbofH35Tt7LcI' },
    { title: 'Climbing the Ladder', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7NDXF1cM-1SaAVKq-oV2olgMdk_zIsIhvSjyc2u9wjjhKdWM598CYqa7QrSKGCU3CJlrNMwWqKHRc4eY8NbCbhZYZVAG5JYSfAvjHpyyztBuVhSIAUaeWhtK5QVppfm-oT0ajHyiG8KEK8f0jH7oBJNNAUC99t-qmYd0VXk1d6bEXjUqfc_WC4wA368PfmArbDrghwnTj6EiD8aQkticCv2FN59bHCp6oPfD5aGFncmIB634zNReY9vLDWcdszNQbofH35Tt7LcI' },
    { title: 'Innovating Solutions', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7NDXF1cM-1SaAVKq-oV2olgMdk_zIsIhvSjyc2u9wjjhKdWM598CYqa7QrSKGCU3CJlrNMwWqKHRc4eY8NbCbhZYZVAG5JYSfAvjHpyyztBuVhSIAUaeWhtK5QVppfm-oT0ajHyiG8KEK8f0jH7oBJNNAUC99t-qmYd0VXk1d6bEXjUqfc_WC4wA368PfmArbDrghwnTj6EiD8aQkticCv2FN59bHCp6oPfD5aGFncmIB634zNReY9vLDWcdszNQbofH35Tt7LcI' },
    { title: 'Designing the Future', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7NDXF1cM-1SaAVKq-oV2olgMdk_zIsIhvSjyc2u9wjjhKdWM598CYqa7QrSKGCU3CJlrNMwWqKHRc4eY8NbCbhZYZVAG5JYSfAvjHpyyztBuVhSIAUaeWhtK5QVppfm-oT0ajHyiG8KEK8f0jH7oBJNNAUC99t-qmYd0VXk1d6bEXjUqfc_WC4wA368PfmArbDrghwnTj6EiD8aQkticCv2FN59bHCp6oPfD5aGFncmIB634zNReY9vLDWcdszNQbofH35Tt7LcI' },
    { title: 'Breaking Barriers', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7NDXF1cM-1SaAVKq-oV2olgMdk_zIsIhvSjyc2u9wjjhKdWM598CYqa7QrSKGCU3CJlrNMwWqKHRc4eY8NbCbhZYZVAG5JYSfAvjHpyyztBuVhSIAUaeWhtK5QVppfm-oT0ajHyiG8KEK8f0jH7oBJNNAUC99t-qmYd0VXk1d6bEXjUqfc_WC4wA368PfmArbDrghwnTj6EiD8aQkticCv2FN59bHCp6oPfD5aGFncmIB634zNReY9vLDWcdszNQbofH35Tt7LcI' }
  ]

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <main className="flex-1 px-40 py-10">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1 mx-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 p-4 mb-6">
              <div className="flex min-w-72 flex-col gap-2">
                <h1 id="welcome-msg" className="text-3xl font-bold text-slate-900 mb-2">
                  Welcome, {username}!
                </h1>
                <p className="text-slate-500 text-base font-normal leading-normal">
                  Explore alumni achievements and find inspiration for your career journey.
                </p>
              </div>
            </div>
            
            <div className="px-4 py-3 bg-white rounded-lg shadow-sm mb-6">
              <label className="flex flex-col min-w-40 h-12 w-full">
                <div className="relative w-full flex-1 h-full">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 pointer-events-none">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    id="alumni-search"
                    className="form-input w-full rounded-xl border border-gray-200 bg-gray-50 h-12 pl-12 pr-4 text-base text-slate-800 placeholder:text-slate-400 focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4] transition"
                    placeholder="Search alumni by industry, achievements, or contributions"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </label>
              
              <div className="flex flex-wrap gap-3 p-3 pr-4 mt-2">
                <select className="w-48 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]">
                  <option value="all">All Industries</option>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Entrepreneurship">Entrepreneurship</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Finance">Finance</option>
                </select>
                
                <select className="w-48 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]">
                  <option value="all">All Achievements</option>
                  <option value="app">Developed a groundbreaking app</option>
                  <option value="award">Won a national design award</option>
                  <option value="startup">Founded a successful startup</option>
                  <option value="research">Published research in a top journal</option>
                  <option value="portfolio">Managed a large investment portfolio</option>
                </select>
                
                <select className="w-48 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]">
                  <option value="all">All Extracurricular</option>
                  <option value="coding">Mentored students in coding</option>
                  <option value="workshop">Led a design workshop</option>
                  <option value="events">Participated in entrepreneurship events</option>
                  <option value="projects">Volunteered in engineering projects</option>
                  <option value="seminars">Organized finance seminars</option>
                </select>
                
                <select className="w-48 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#1173d4] focus:ring-2 focus:ring-[#1173d4]">
                  <option value="all">All Years</option>
                  <option value="2022">2022</option>
                  <option value="2021">2021</option>
                  <option value="2020">2020</option>
                  <option value="2019">2019</option>
                </select>
              </div>
            </div>
            
            <section className="mb-12">
              <h2 className="text-slate-800 text-2xl font-bold leading-tight tracking-tight px-4 pb-4 pt-5">
                Featured Alumni
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
                {featuredAlumni.map((alumni) => (
                  <div key={alumni.id} className="flex flex-col gap-4 rounded-lg">
                    <a
                      href={`/profile?id=${alumni.id}`}
                      className="block rounded-lg shadow-md transition transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1173d4]"
                    >
                      <div
                        className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                        style={{ backgroundImage: `url("${alumni.image}")` }}
                      />
                    </a>
                    <div>
                      <p className="text-slate-800 text-lg font-semibold leading-normal">{alumni.name}</p>
                      <p className="text-slate-500 text-sm font-normal leading-normal">{alumni.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            
            <section className="mb-12">
              <h2 className="text-slate-800 text-2xl font-bold leading-tight tracking-tight px-4 pb-3 pt-5">
                Inspiration Board
              </h2>
              <div className="border-b border-gray-200">
                <nav className="flex px-4 gap-8 -mb-px">
                  <a className="flex flex-col items-center justify-center border-b-2 border-[#1173d4] text-[#1173d4] pb-3 pt-4" href="#">
                    <p className="text-sm font-bold leading-normal">Stories</p>
                  </a>
                  <a className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 hover:text-[#1173d4] hover:border-[#1173d4] pb-3 pt-4" href="#">
                    <p className="text-sm font-bold leading-normal">Awards</p>
                  </a>
                  <a className="flex flex-col items-center justify-center border-b-2 border-transparent text-slate-500 hover:text-[#1173d4] hover:border-[#1173d4] pb-3 pt-4" href="#">
                    <p className="text-sm font-bold leading-normal">Badges</p>
                  </a>
                </nav>
              </div>
              <div className="flex w-full overflow-hidden px-4 py-6">
                <div className="flex items-start justify-start gap-6">
                  {inspirationStories.map((story, index) => (
                    <div key={index} className="flex flex-col justify-center gap-2 w-32 text-left">
                      <div
                        className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg shadow-sm"
                        style={{ backgroundImage: `url("${story.image}")` }}
                      />
                      <p className="text-slate-800 text-sm font-medium leading-normal">{story.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
