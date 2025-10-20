import { Link } from 'react-router-dom'
import { Users, Briefcase, Lightbulb } from 'lucide-react'

export default function Home() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <main className="flex flex-1 flex-col">
          <section 
            className="relative flex min-h-[600px] flex-col items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-16 text-white"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8ia_xVE1YvHqKE8AiZHxBRvp5bkw-kfHAWUm6rK7dY-ygnelqRDl_vi-dic3JHIbOVMwsfUQ0Z4deRchKxtat7C9v2GLH7kOC7knVQw1nhVkKJ0P91paggaw4A1RM8-bmHnAb5E7ORv8xVjobvwONqGWKiMJiGKdCxEYLAZud6Zn_oSe4GsKcD3puOtj0oL7SY3FR1AqDypEgO2crMqVLyIgpL-MTu9FvnRlKWEHwwjupB9sLtlc4xD6JlI07BtnlfFQMeiLk7ck")`
            }}
          >
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Inspiring the Next Generation of Innovators
              </h1>
              <p className="mt-4 text-lg font-light md:text-xl">
                Connect with successful TechVista University alumni, explore career paths, and gain insights into the world of engineering. Our platform ensures data privacy while fostering a vibrant community of learning and growth.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/alumniregistration"
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-[#1173d4] text-white text-base font-bold leading-normal tracking-[0.015em] transition-colors duration-200 hover:bg-[#0f63b6]"
                >
                  <span className="truncate">Alumni Registration</span>
                </Link>
                <Link
                  to="/about"
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-white/20 text-white backdrop-blur-sm text-base font-bold leading-normal tracking-[0.015em] transition-colors duration-200 hover:bg-white/30"
                >
                  <span className="truncate">Learn More</span>
                </Link>
              </div>
            </div>
          </section>
          
          <section className="bg-slate-50 py-20 px-4">
            <div className="mx-auto max-w-5xl">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Empowering Students, Connecting Alumni
                </h2>
                <p className="mt-4 text-lg text-slate-600">
                  TechVista University's Alumni Platform bridges the gap between current students and accomplished graduates, offering a unique space for mentorship, career exploration, and community building.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
                <div className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-[#1173d4]">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold text-slate-900">Connect with Alumni</h3>
                    <p className="text-sm text-slate-500">Network with successful TechVista University alumni and build valuable connections.</p>
                  </div>
                </div>
                
                <div className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-[#1173d4]">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold text-slate-900">Explore Career Paths</h3>
                    <p className="text-sm text-slate-500">Discover diverse career paths in engineering and related fields through alumni profiles.</p>
                  </div>
                </div>
                
                <div className="flex flex-col gap-4 rounded-lg bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-[#1173d4]">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold text-slate-900">Gain Industry Insights</h3>
                    <p className="text-sm text-slate-500">Access exclusive industry insights, advice, and mentorship from experienced professionals.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <footer className="bg-white border-t border-slate-200">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-4">
                <a className="text-base text-slate-500 hover:text-slate-900" href="#">Privacy Policy</a>
                <a className="text-base text-slate-500 hover:text-slate-900" href="#">Terms of Service</a>
                <a className="text-base text-slate-500 hover:text-slate-900" href="#">Contact Us</a>
              </div>
              <p className="text-base text-slate-500">© 2024 TechVista University. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
